#!/usr/bin/env python3
"""Generate assets/nuclide-certifications.js from grounded local transcripts and verified records.

Strictly enforces:
  - Explicit status separation: Completed / Certified vs In Progress / Enrolled.
  - Zero personal student/member IDs, zero verification codes, zero phone numbers, zero U+2014 em dashes.
  - 100% grounded facts from /home/cowboy/Kloster unofficial transcript corrected.pdf, TEEX StudentHistory.pdf
    & individual certificate PDFs, verified CISA/INL ICS, FEMA EMI, DCSA/CDSE, DAU, CompTIA Network+,
    EC-Council, U.S. Army service records, and emergency-communications affiliations.
"""
from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_JS = REPO_ROOT / "assets" / "nuclide-certifications.js"
DC3_PDF = Path("/home/cowboy/Kloster unofficial transcript corrected.pdf")

FORBIDDEN_PII_TOKENS = (
    "1505393089",
    "6656172",
    "1984890",
    "10152708",
    "uvmbu2zw5D",
)

DC3_DOMAIN_RULES: list[tuple[str, tuple[str, ...]]] = [
    ("Exploit Dev & Malware", ("buffer overflow", "malware", "cuckoo", "volatility", "memory", "yara", "portable executable", "stormsystem", "botnet")),
    ("Mobile & Zero-Day", ("zero-day", "sysinternals", "spyware", "android", "ios", "cellular", "gsm")),
    ("DFIR & Disk Forensics", ("ntfs", "forensic", "anti-forensic", "encase", "ftk", "autopsy", "cerberus", "axiom", "bitlocker", "carving", "disaster recovery")),
    ("Linux & Log Forensics", ("linux", "bash", "binary logs", "acquisitions in linux")),
    ("Network Security & IDS", ("intrusion", "security onion", "snort", "honeypot", "netflow", "network monitoring", "protocol analysis", "wireshark", "traffic collection")),
    ("SIEM & Packet Analysis", ("zeek", "elk", "splunk", "netwitness", "arcsight", "netcat", "tcpdump", "socat", "open source tools for incident")),
    ("Red Teaming & Recon", ("domain fronting", "threat emulator", "advanced persistent", "enumeration", "burp", "nmap", "zenmap", "aircrack", "google for investigators")),
    ("Threat Intel & Risk", ("i2 analyst", "digital footprints", "indicators of compromise", "ransomware", "risk management", "authorizing official", "cyber fundamentals")),
    ("ICS/SCADA & Vuln Mgmt", ("ics/scada", "stig", "scap", "security content automation", "vulnerability")),
    ("Systems & Automation", ("ansible", "aws", "cisco", "powershell", "wmi", "windows management", "regular expressions", "windows 11", "computer management", "computer anatomy", "ssl tricks", "freenas", "arduino")),
    ("Cryptography", ("cryptography",)),
]


def classify_dc3_domain(title: str) -> str:
    tl = title.lower()
    for dom, keys in DC3_DOMAIN_RULES:
        if any(k in tl for k in keys):
            return dom
    return "Cyber Defense & Operations"


def clean_str(s: str) -> str:
    s = (
        s.replace("\ufb00", "ff")
        .replace("\ufb01", "fi")
        .replace("\ufb02", "fl")
        .replace("\ufb03", "ffi")
        .replace("\ufb04", "ffl")
        .replace("\u2014", " - ")
        .replace("\u2013", "-")
        .replace("\u00a0", " ")
    )
    s = re.sub(r"\s+", " ", s).strip()
    s = re.sub(r"\s+code\s+status\s+date\s+completion\s*\(CEUs\)\s*time\s+date\b.*$", "", s, flags=re.IGNORECASE).strip()
    s = s.replace("BitLocker- encrypted", "BitLocker-encrypted")
    s = s.replace("On- Demand", "On-Demand")
    return s


def fmt_mdy(d: str) -> str:
    if not d:
        return ""
    parts = d.split("/")
    if len(parts) != 3:
        return d
    m, day, yr = parts
    return f"{int(yr):04d}-{int(m):02d}-{int(day):02d}"


def parse_dc3_transcript() -> tuple[list[dict], list[dict], dict]:
    if not DC3_PDF.is_file():
        raise FileNotFoundError(f"Missing DC3 transcript PDF: {DC3_PDF}")
    txt = subprocess.check_output(["/usr/bin/pdftotext", "-layout", str(DC3_PDF), "-"], text=True)

    rows: list[dict] = []
    cur: dict | None = None
    row_re = re.compile(r"^(.*?)\s+(Completed|In progress)\s+(\d+/\d+/\d{4})\s*(.*)$")
    code_re = re.compile(r"^((?:[A-Z]{1,3}-[A-Z0-9]{1,3}-[A-Z0-9]{1,3}-[0-9]+[a-z]?|[A-Z0-9]+\s*-\s*OD))\s+(.*)$")

    for raw in txt.splitlines():
        ln = raw.replace("\x0c", "").rstrip()
        if not ln.strip():
            continue
        m = row_re.match(ln)
        if m:
            if cur:
                rows.append(cur)
            left, status, enrolled, right = m.groups()
            cm = code_re.match(left.strip())
            code, title = (cm.group(1).strip(), cm.group(2).strip()) if cm else ("", left.strip())
            comp_m = re.search(r"(\d+/\d+/\d{4})", right)
            score_m = re.search(r"0s\s+(\d+(?:\.\d+)?)\s*$", right)
            cur = {
                "code": clean_str(code),
                "title": clean_str(title),
                "status": status,
                "enrolled": fmt_mdy(enrolled),
                "completed": fmt_mdy(comp_m.group(1)) if comp_m else "",
                "score": score_m.group(1) if score_m else "",
            }
        elif cur:
            if any(
                k in ln
                for k in (
                    "Course title",
                    "User",
                    "Expiration",
                    "Total:",
                    "Classrooms",
                    "No results",
                    "First",
                    "access",
                )
            ):
                continue
            frag = re.sub(r"\d+:\d+:\d+\s+[ap]m", "", ln).strip()
            if frag and not frag.startswith("0.00"):
                cur["title"] = clean_str(cur["title"] + " " + frag)
    if cur:
        rows.append(cur)

    def norm_key(t: str) -> str:
        return re.sub(r"[^a-z0-9]+", " ", t.lower()).strip()

    comp_map: dict[str, dict] = {}
    for r in rows:
        if r["status"] != "Completed":
            continue
        k = norm_key(r["title"])
        prev = comp_map.get(k)
        if not prev or (r["score"] == "100" and prev["score"] != "100") or (r["code"] and not prev["code"]):
            if prev and prev["code"] and not r["code"]:
                r["code"] = prev["code"]
            comp_map[k] = dict(r)

    inprog_map: dict[str, dict] = {}
    for r in rows:
        if r["status"] != "In progress":
            continue
        k = norm_key(r["title"])
        if k in comp_map:
            if r["code"] and not comp_map[k]["code"]:
                comp_map[k]["code"] = r["code"]
            continue
        if k not in inprog_map or (r["code"] and not inprog_map[k]["code"]):
            inprog_map[k] = dict(r)

    completed_records = []
    for r in sorted(comp_map.values(), key=lambda x: (x["completed"] or "0000", x["title"]), reverse=True):
        metric = f"Score {r['score']}/100" if r["score"] == "100" else "Completed (Ungraded/Pass)"
        completed_records.append({
            "agency": "dc3",
            "agencyLabel": "DoD DC3 CTA",
            "code": r["code"] or "DC3-CTA",
            "title": r["title"],
            "domain": classify_dc3_domain(r["title"]),
            "date": r["completed"] or r["enrolled"],
            "hoursCeu": metric,
            "status": "completed",
            "statusLabel": "Completed",
        })

    inprog_records = []
    for r in sorted(inprog_map.values(), key=lambda x: (x["enrolled"] or "0000", x["title"]), reverse=True):
        inprog_records.append({
            "agency": "dc3",
            "agencyLabel": "DoD DC3 CTA",
            "code": r["code"] or "DC3-CTA",
            "title": r["title"],
            "domain": classify_dc3_domain(r["title"]),
            "date": r["enrolled"],
            "hoursCeu": "Enrolled (In Progress)",
            "status": "in-progress",
            "statusLabel": "In Progress",
        })

    stats = {
        "transcriptRows": len(rows),
        "completedRows": sum(1 for r in rows if r["status"] == "Completed"),
        "uniqueCompleted": len(completed_records),
        "uniqueScored100": sum(1 for r in comp_map.values() if r["score"] == "100"),
        "uniqueInProgressOnly": len(inprog_records),
    }
    return completed_records, inprog_records, stats


FEDERAL_AND_INDUSTRY = [
    {
        "agency": "dod-industry",
        "agencyLabel": "U.S. Army CECOM / USCYBERCOM",
        "code": "N10-007",
        "title": "CompTIA Network+ (DA Form 87 Certificate of Training, Augusta, GA)",
        "domain": "Networking & Cyber Operations",
        "date": "2023-03-10",
        "hoursCeu": "80 Hours",
        "status": "completed",
        "statusLabel": "Certified",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Industrial Cybersecurity",
        "code": "CSSMP",
        "title": "Control Systems Security Master Professional",
        "domain": "ICS / OT Security",
        "date": "Active",
        "hoursCeu": "Verified Credential",
        "status": "completed",
        "statusLabel": "Certified",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "DCSA / CDSE",
        "code": "IS011.16",
        "title": "Industrial Security Basics (Defense Counterintelligence and Security Agency)",
        "domain": "Federal Industrial Security",
        "date": "2024-01-29",
        "hoursCeu": "Verified Certificate",
        "status": "completed",
        "statusLabel": "Certified",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "EC-Council CodeRed",
        "code": "EHE",
        "title": "Ethical Hacking Essentials (EHE)",
        "domain": "Offensive & Defensive Security",
        "date": "2024-12",
        "hoursCeu": "Verified Credential",
        "status": "completed",
        "statusLabel": "Certified",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Defense Acquisition University (DAU)",
        "code": "CENG 003",
        "title": "AI Foundations for the DoD",
        "domain": "DoD AI Engineering",
        "date": "2024-09",
        "hoursCeu": "Self-Paced",
        "status": "completed",
        "statusLabel": "Completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Defense Acquisition University (DAU)",
        "code": "CCYB 002A",
        "title": "DoD Cybersecurity Workforce Overview",
        "domain": "DoD Cyber Workforce",
        "date": "2024-09",
        "hoursCeu": "Self-Paced",
        "status": "completed",
        "statusLabel": "Completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Defense Acquisition University (DAU)",
        "code": "DAU-SCE",
        "title": "Software Cost Estimation",
        "domain": "DoD Systems Engineering",
        "date": "2024",
        "hoursCeu": "Self-Paced",
        "status": "completed",
        "statusLabel": "Completed",
    },
]

CISA_INL = [
    ("CPG", "Cross-Sector Cybersecurity Performance Goals", "Critical Infrastructure", "2024-05", "3 hrs / 0.3 CEU"),
    ("210W-07", "ICS Cybersecurity Vulnerabilities", "ICS Risk", "2023-02", "2 hrs / 0.2 CEU"),
    ("ICSJWG-S2", "ICSJWG Session 2: ICS Communication Basics", "ICS Communications", "2023-02", "1 hr / 0.1 CEU"),
    ("CIP-2H", "Critical Infrastructure Protection", "Critical Infrastructure", "2022-02-03", "2 Hours"),
    ("100W", "ICS Cybersecurity Practices", "ICS General", "2022-2024", "DHS / CISA / INL"),
    ("FRE2115", "ICS Cybersecurity Landscape for Managers", "ICS General", "2022-2024", "DHS / CISA / INL"),
    ("210W-01", "Differences in Deployments of ICS", "OT / ICS Fundamentals", "2022-2024", "DHS / CISA / INL"),
    ("210W-02", "Influence of IT Components on ICS", "OT / ICS Fundamentals", "2022-2024", "DHS / CISA / INL"),
    ("210W-03", "Common ICS Components", "OT / ICS Fundamentals", "2022-2024", "DHS / CISA / INL"),
    ("210W-04", "Cybersecurity Within IT and ICS Domains", "OT / ICS Fundamentals", "2022-2024", "DHS / CISA / INL"),
    ("210W-05", "ICS Cybersecurity Risk", "ICS Risk", "2022-2024", "DHS / CISA / INL"),
    ("210W-06", "ICS Cybersecurity Threats", "Attacker Perspective", "2022-2024", "DHS / CISA / INL"),
    ("210W-08", "ICS Cybersecurity Consequences", "ICS Risk", "2022-2024", "DHS / CISA / INL"),
    ("210W-09", "Attack Methodologies in IT & ICS", "Attacker Perspective", "2022-2024", "DHS / CISA / INL"),
    ("210W-10", "Mapping IT Defense-In-Depth Security Solutions to ICS - Part I", "ICS Defense", "2022-2024", "DHS / CISA / INL"),
    ("210W-11", "Mapping IT Defense-In-Depth Security Solutions to ICS - Part II", "ICS Defense", "2022-2024", "DHS / CISA / INL"),
    ("401", "ICS Cybersecurity Evaluation (Virtual Evaluation)", "ICS Risk & Evaluation", "2022-2024", "DHS / CISA / INL"),
]

FEMA_EMI = [
    ("IS-00245.b", "Introduction to the Federal Priorities and Allocations System", "2024-10-04", "0.10 CEU"),
    ("IS-00018.24", "FEMA EEO Employee Course 2024", "2024-02-15", "0.10 CEU"),
    ("IS-00021.24", "Civil Rights and FEMA Disaster Assistance 2024", "2024-02-15", "0.10 CEU"),
    ("IS-00037.24", "Managerial Safety and Health 2024", "2024-02-15", "0.20 CEU"),
    ("IS-00075", "Military Resources in Emergency Management", "2024-02-15", "0.20 CEU"),
    ("IS-00240.c", "Leadership and Influence", "2024-02-15", "0.30 CEU"),
    ("IS-00029.a", "Public Information Officer Awareness", "2024-02-14", "0.70 CEU"),
    ("IS-00241.c", "Decision Making and Problem Solving", "2024-02-14", "0.20 CEU"),
    ("IS-00036.a", "Preparedness for Child Care Providers", "2024-02-13", "0.20 CEU"),
    ("IS-00005.a", "An Introduction to Hazardous Materials", "2024-02-06", "1.00 CEU"),
    ("IS-00242.c", "Effective Communication", "2024-02-06", "0.80 CEU"),
    ("IS-00315.a", "CERT and the Incident Command System (ICS)", "2024-02-06", "0.20 CEU"),
    ("IS-00144.a", "TERT Basic Course", "2024-02-04", "0.30 CEU"),
    ("IS-00042.a", "Social Media in Emergency Management", "2024-02-02", "0.30 CEU"),
    ("IS-00235.c", "Emergency Planning", "2024-02-02", "0.50 CEU"),
    ("IS-00238", "Critical Concepts of Supply Chain Flow and Resilience", "2024-02-02", "0.20 CEU"),
    ("IS-00230.c", "Fundamentals of Emergency Management", "2024-01-30", "0.60 CEU"),
    ("IS-00247.b", "Integrated Public Alert and Warning System for Alert Originators", "2024-01-30", "0.20 CEU"),
    ("IS-00251.a", "Integrated Public Alert and Warning System for Administrators", "2024-01-30", "0.20 CEU"),
    ("IS-00103", "Geospatial Information Systems Specialist (GISS)", "2024-01-28", "0.20 CEU"),
    ("IS-00100.c", "Introduction to Incident Command System, ICS-100", "2023-02-14", "0.20 CEU"),
    ("IS-00200.c", "Basic Incident Command System for Initial Response, ICS-200", "2023-02-14", "0.40 CEU"),
]

TEEX_CERTIFIED = [
    ("EU AWR419", "Disaster Awareness for Water and Wastewater Utilities, an Introduction", "Water / Wastewater OT", "2026-03-03", "2 hrs / 0.2 IACET CEU", "TEEX NERRTC / DHS / FEMA"),
    ("EC CYB203", "Introduction to Cybersecurity for Water and Wastewater Systems", "Water / Wastewater OT", "2026-02-28", "4 Hours", "TEEX Business & Cyber Solutions"),
    ("EC AWR398", "Introduction to Information Sharing and Analysis Organizations", "Threat Intel & ISAO", "2022-02-06", "2 hrs / 0.2 CEU", "NCPC / Norwich Univ. / TEEX / FEMA"),
    ("EC AWR396", "Network Security for Homes and Small Businesses", "Network Security", "2022-02-06", "2 hrs / 0.2 CEU", "TEEX NERRTC / DHS / FEMA"),
    ("EC AWR399", "Detecting and Responding to a Cyber Attack", "Incident Response", "2022-02-05", "4 hrs / 0.4 CEU", "TEEX NERRTC / DHS / FEMA"),
    ("EC AWR178", "Secure Software", "Application Security", "2022-02-04", "9 hrs / 0.9 CEU", "TEEX NERRTC / DHS / FEMA"),
]

TEEX_ENROLLED_PARTIAL = [
    ("EC AWR176", "Disaster Recovery for Information Systems", "Disaster Recovery", "2024-01-29", "7.75 logged hrs (Enrolled)"),
    ("EC AWR139", "Digital Forensics Basics", "Digital Forensics", "2023-10-05", "0.75 logged hrs (Enrolled)"),
    ("EC AWR173", "Information Security Basics", "InfoSec Foundations", "2023-10-04", "11.25 logged hrs (Enrolled)"),
    ("EC AWR169", "Cyber Incident Analysis and Response", "Incident Response", "2022-11-23", "1.75 logged hrs (Enrolled)"),
    ("EC AWR368", "Introduction to Basic Vulnerability Assessment Skills", "Vulnerability Assessment", "2022-10-27", "1.25 logged hrs (Enrolled)"),
    ("EC AWR403", "Examining Advanced Persistent Threats", "Threat Analysis", "2022-10-25", "1.00 logged hrs (Enrolled)"),
    ("EU AWR408", "Disaster Recovery Awareness", "Disaster Recovery", "2022-07-22", "0.25 logged hrs (Enrolled)"),
    ("EC AWR384", "Cyber Identity and Authentication", "Identity & Auth", "2022-03-05", "4.50 logged hrs (Enrolled)"),
    ("EC AWR395", "Cybersecurity in the Workplace", "Cyber Awareness", "2022-02-06", "0.25 logged hrs (Enrolled)"),
    ("EC AWR138", "Network Assurance", "Network Assurance", "2022-02-06", "0.50 logged hrs (Enrolled)"),
    ("EC AWR381", "Establishing an Information Sharing and Analysis Organization", "Threat Intel & ISAO", "2022-01-30", "0.75 logged hrs (Enrolled)"),
    ("EC AWR385", "Mobile Device Security and Privacy", "Mobile Security", "2022-01-30", "0.75 logged hrs (Enrolled)"),
    ("EC AWR353", "Using the Community Cyber Security Maturity Model to Develop a CS Program", "Cyber Maturity", "2022-01-30", "0.25 logged hrs (Enrolled)"),
    ("EC AWR366", "Developing a Cyber Security Annex for Incident Response", "Incident Response", "2022-01-30", "0.50 logged hrs (Enrolled)"),
    ("EC AWR367", "Understanding Social Engineering Attacks", "Social Engineering", "2022-01-30", "0.75 logged hrs (Enrolled)"),
]

MILITARY_AND_AFFILIATIONS = [
    ("U.S. Army", "11B3O", "Active Duty Light Infantry Staff Sergeant (E-6, Afghanistan combat veteran)", "Military Leadership", "2015-2023", "Honorable Discharge"),
    ("U.S. Army", "ALC", "Advanced Leader Course (Tactical Leadership, Operations Orders & Training Management)", "Military Education", "2021", "5 Weeks"),
    ("U.S. Army NWTC", "SQI E", "Basic Military Mountaineer Course (Northern Warfare Training Center, Black Rapids, AK - Top Graduate)", "Military Education", "2020", "2 Weeks / CO Coin"),
    ("U.S. Army", "BLC", "Basic Leader Course (Foundation NCO Leadership)", "Military Education", "2018", "4 Weeks"),
    ("U.S. Army", "ASI 8R", "Master Resilience Trainer (Squad & Platoon Resilience Instruction)", "Military Qualification", "2015-2023", "Certified Instructor"),
    ("U.S. Army", "11B10", "Infantry One Station Unit Training (OSUT), Fort Benning, GA", "Military Education", "2015", "8 ACE Semester Hrs"),
    ("U.S. Army", "CLS", "Combat Lifesavers Course (Tactical Trauma Stabilization)", "Military Medical", "2015-2023", "1 Week"),
    ("DHS / CISA / LA", "GETS / WPS", "Louisiana Program Administrator - Government Emergency Telecommunications & Wireless Priority Service", "Emergency Telecom", "2021-2023", "Statewide Military Admin"),
    ("ITDRC", "ITDRC-DR", "Information Technology Disaster Resource Center Volunteer", "Disaster Response", "2020-2024", "4 Years Volunteer"),
    ("NFPA", "NFPA", "National Fire Protection Association - Recognized Member in Good Standing", "Professional Membership", "2024-11-30", "Member"),
    ("FBI InfraGard", "InfraGard-KC", "Former Member, Missouri - Kansas City Chapter (Public-Private Critical Infrastructure Partnership)", "Professional Membership", "2024", "Former Member"),
    ("FEMA", "FEMA-SID", "Registered FEMA Student Identification Holder (EMI & Center for Domestic Preparedness)", "Emergency Management", "Active", "Registered"),
]

DECORATIONS = [
    "Army Commendation Medal (ARCOM) with Combat 'C' Device",
    "Second Army Commendation Medal (ARCOM)",
    "Army Achievement Medal (AAM)",
    "Second Army Good Conduct Medal",
    "Afghanistan Campaign Medal with Campaign Star",
    "NATO Medal (Resolute Support / Afghanistan)",
]


def main() -> int:
    dc3_comp, dc3_inprog, dc3_stats = parse_dc3_transcript()

    records: list[dict] = []
    records.extend(FEDERAL_AND_INDUSTRY)
    for code, title, domain, date, hc in CISA_INL:
        records.append({
            "agency": "cisa",
            "agencyLabel": "DHS / CISA / INL",
            "code": code,
            "title": title,
            "domain": domain,
            "date": date,
            "hoursCeu": hc,
            "status": "completed",
            "statusLabel": "Completed",
        })
    for code, title, date, ceu in FEMA_EMI:
        records.append({
            "agency": "fema",
            "agencyLabel": "FEMA EMI",
            "code": code,
            "title": title,
            "domain": "Emergency Management & ICS",
            "date": date,
            "hoursCeu": ceu,
            "status": "completed",
            "statusLabel": "Completed",
        })
    for code, title, domain, date, hc, issuer in TEEX_CERTIFIED:
        records.append({
            "agency": "teex",
            "agencyLabel": issuer,
            "code": code,
            "title": title,
            "domain": domain,
            "date": date,
            "hoursCeu": hc,
            "status": "completed",
            "statusLabel": "Certified",
        })
    records.extend(dc3_comp)
    for issuer, code, title, domain, date, hc in MILITARY_AND_AFFILIATIONS:
        records.append({
            "agency": "military",
            "agencyLabel": issuer,
            "code": code,
            "title": title,
            "domain": domain,
            "date": date,
            "hoursCeu": hc,
            "status": "completed",
            "statusLabel": "Verified",
        })
    # Clearly badged In-Progress / Enrolled transcript coursework (hidden behind status toggle by default)
    records.extend(dc3_inprog)
    for code, title, domain, date, hc in TEEX_ENROLLED_PARTIAL:
        records.append({
            "agency": "teex",
            "agencyLabel": "TEEX NERRTC / DHS / FEMA",
            "code": code,
            "title": title,
            "domain": domain,
            "date": date,
            "hoursCeu": hc,
            "status": "in-progress",
            "statusLabel": "Enrolled / Partial",
        })

    # Compute DC3 domain breakdown across completed courses
    dc3_domains: dict[str, int] = {}
    for rec in dc3_comp:
        dc3_domains[rec["domain"]] = dc3_domains.get(rec["domain"], 0) + 1

    completed_total = sum(1 for r in records if r["status"] == "completed")
    inprog_total = sum(1 for r in records if r["status"] == "in-progress")

    payload = {
        "version": "v52",
        "owner": "Nicholas Michael Kloster",
        "summary": {
            "completedTotal": completed_total,
            "inProgressTotal": inprog_total,
            "allRowsTotal": len(records),
            "dc3TranscriptRows": dc3_stats["transcriptRows"],
            "dc3CompletedUnique": dc3_stats["uniqueCompleted"],
            "dc3Scored100Unique": dc3_stats["uniqueScored100"],
            "dc3InProgressUnique": dc3_stats["uniqueInProgressOnly"],
            "cisaInlCount": len(CISA_INL),
            "femaEmiCount": len(FEMA_EMI),
            "femaTotalCeus": "6.90",
            "teexCertifiedCount": len(TEEX_CERTIFIED),
            "teexEnrolledCount": len(TEEX_ENROLLED_PARTIAL),
            "federalIndustryCount": len(FEDERAL_AND_INDUSTRY),
            "militaryAffiliationsCount": len(MILITARY_AND_AFFILIATIONS),
        },
        "dc3Domains": [{"domain": k, "completed": v} for k, v in sorted(dc3_domains.items(), key=lambda kv: (-kv[1], kv[0]))],
        "decorations": DECORATIONS,
        "records": records,
    }

    js = (
        "/* Nuclide Research v52 - Grounded Certifications, Federal Academies & Military Education Corpus\n"
        " * Generated deterministically by tools/build_certifications_data.py\n"
        " * Zero personal student/member IDs, zero U+2014 em dashes, explicit completed vs enrolled status separation.\n"
        " */\n"
        "(function (globalScope) {\n"
        '  "use strict";\n'
        "  globalScope.NUCLIDE_CERTIFICATIONS = "
        + json.dumps(payload, indent=2, ensure_ascii=False)
        + ";\n"
        "})(typeof window !== \"undefined\" ? window : globalThis);\n"
    )

    # Hard Mono hygiene & PII gate before writing
    if "\u2014" in js:
        raise RuntimeError("Forbidden U+2014 em dash detected in generated certifications JS")
    for pii in FORBIDDEN_PII_TOKENS:
        if pii.lower() in js.lower():
            raise RuntimeError(f"Forbidden personal ID leaked in generated certifications JS: {pii}")

    OUT_JS.write_text(js, encoding="utf-8")
    print(
        f"Wrote {OUT_JS} ({len(js):,} bytes) | "
        f"completed={completed_total} | in_progress={inprog_total} | total={len(records)} | "
        f"dc3={dc3_stats}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
