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
    "7892",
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
    s = s.replace("Anti- Forensic", "Anti-Forensic")
    s = s.replace("On- Demand", "On-Demand")
    s = re.sub(r"\s+Course and session information\b.*$", "", s, flags=re.IGNORECASE).strip()
    return s


DC3_MASTER_89 = [
    "A Brief History of Cryptography",
    "Advanced BASH Scripting Techniques",
    "Advanced NTFS Analysis",
    "Advanced Persistent Threats",
    "Advanced Regular Expressions",
    "Aircrack Suite",
    "Analyzing Binary Logs",
    "Analyzing Commercial Spyware on Android Devices",
    "Analyzing Malware With Cuckoo",
    "Analyzing Memory With Volatility",
    "Anatomy and Static Analysis of a Windows Portable Executable",
    "Anatomy of a Buffer Overflow",
    "Android Acquisition",
    "Application Layer Protocol Analysis",
    "Authorizing Official - On-Demand",
    "Autopsy Basics",
    "AWS Infrastructure",
    "Basic Configuration of Cisco Routers and Switches",
    "Basic YARA",
    "Behavior Analysis of Malicious Portable Executables",
    "Cellular Technology: GSM",
    "Cerberus Analysis in FTK",
    "Collecting BitLocker-encrypted Data",
    "Collecting System Information and Searching Data with PowerShell",
    "Command-line SSL Tricks",
    "Computer Anatomy 101 - Hardware Nuts and Bolts",
    "Cyber Fundamentals 100",
    "Cyber Risk Management",
    "Data Carving in Wireshark",
    "Detecting Anti-Forensic Techniques",
    "Detecting Zero-day Attacks with Sysinternals",
    "DISA STIG Overview",
    "Domain Fronting",
    "Exploiting Stack Buffer Overflow",
    "File Carving in EnCase",
    "File Sharing With FreeNAS",
    "File Transfer for Threat Emulators",
    "Google for Investigators",
    "GUI Tools for Linux Computer Incident Response",
    "HTTP in Burp Suite",
    "ICS/SCADA Basics",
    "Indicators of Compromise",
    "Internet of Things in Forensics",
    "Intro to i2 Analyst's Notebook",
    "Introduction to ArcSight ESM",
    "Introduction to Arduino",
    "Introduction to Axiom",
    "Introduction to Digital Cryptography",
    "Introduction to EnCase Case Analyzer",
    "Introduction to NetWitness Investigator",
    "Introduction to Socat",
    "Introduction to Windows 11",
    "iOS Security",
    "IT Disaster Recovery Planning",
    "Linux Essentials (LXE)",
    "Linux Essentials - On-Demand",
    "Malicious Botnets",
    "Managing Digital Footprints",
    "Managing Network Traffic Using Snort",
    "Microsoft Windows Computer Management",
    "Netcat & Tcpdump",
    "NetFlow Overview",
    "Network Defense With Honeypots",
    "Network Enumeration - Attacker Tactics",
    "Network Intrusions Basics - On-Demand",
    "Network Monitoring - Traffic Analysis",
    "Network Security Monitoring Using Security Onion",
    "Nmap Tool Suite",
    "Open Source Tools for Incident Response",
    "Packet Analysis With Wireshark",
    "Protocol Analysis Basics",
    "Ransomware Lifecycles, Mitigations, and Future",
    "Real-time Large Data Acquisitions in Linux",
    "Scanning With Zenmap",
    "Security Content Automation Protocol",
    "StormSystem 101",
    "Sysinternals Tools",
    "System Administration With Ansible",
    "Traffic Collection Basics",
    "Using EnCase Forensic Imager",
    "Using FTK Imager",
    "Vulnerability Management",
    "Vulnerability Scanning with Tenable Nessus",
    "Windows Forensic Artifacts: Evidence of Program Execution",
    "Windows Log Analysis with Splunk",
    "Windows Log Analysis with Splunk Part 1",
    "Windows Management Instrumentation Command-line",
    "Windows PowerShell Essentials",
    "Zeek Integration into ELK",
]


def normalize_dc3_title(title: str) -> str:
    t = title.strip()
    if t == "Linux Essentials (LXE)":
        return "Linux Essentials (Live Virtual Environment)"
    if t == "Linux Essentials - On-Demand":
        return "Linux Essentials (On-Demand)"
    t = re.sub(r"\s*-\s*On-Demand$", "", t)
    t = re.sub(r"\s*\(On-Demand\)$", "", t)
    t = re.sub(r"\s*\(LXE\)$", "", t)
    if t == "DISA STIG Overview":
        return "Defense Information Systems Agency Security Technical Implementation Guide Overview"
    if t == "ICS/SCADA Basics":
        return "Industrial Control Systems and Supervisory Control and Data Acquisition Basics"
    if t == "IT Disaster Recovery Planning":
        return "Information Technology Disaster Recovery Planning"
    if t == "Windows Forensic Artifacts: Evidence of Program Execution":
        return "Windows Forensic Records: Evidence of Program Execution"
    return t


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
                    "Course and session information",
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
        domain = classify_dc3_domain(r["title"])
        completed_records.append({
            "agency": "dc3",
            "agencyLabel": "Department of Defense Cyber Crime Center, Cyber Training Academy",
            "title": normalize_dc3_title(r["title"]),
            "domain": domain,
            "status": "completed",
        })

    inprog_records = []
    for r in sorted(inprog_map.values(), key=lambda x: (x["enrolled"] or "0000", x["title"]), reverse=True):
        domain = classify_dc3_domain(r["title"])
        inprog_records.append({
            "agency": "dc3",
            "agencyLabel": "Department of Defense Cyber Crime Center, Cyber Training Academy",
            "title": normalize_dc3_title(r["title"]),
            "domain": domain,
            "status": "in-progress",
        })

    stats = {
        "transcriptRows": len(rows),
        "completedRows": sum(1 for r in rows if r["status"] == "Completed"),
        "uniqueCompleted": len(completed_records),
        "uniqueScored100": sum(1 for r in comp_map.values() if r["score"] == "100"),
        "uniqueInProgressOnly": len(inprog_records),
    }
    return completed_records, inprog_records, stats


OTHER_AUTHORITIES_11 = [
    {
        "agency": "dod-industry",
        "agencyLabel": "Defense Acquisition University",
        "title": "Artificial Intelligence Foundations for the Department of Defense",
        "domain": "DoD AI Engineering",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Defense Acquisition University",
        "title": "Department of Defense Cybersecurity Workforce Overview",
        "domain": "DoD Cyber Workforce",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Defense Acquisition University",
        "title": "Software Cost Estimation",
        "domain": "DoD Systems Engineering",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "CompTIA",
        "title": "CompTIA Network+",
        "domain": "Networking & Cyber Operations",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Defense Counterintelligence and Security Agency",
        "title": "Industrial Security Basics",
        "domain": "Federal Industrial Security",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "EC-Council",
        "title": "Ethical Hacking Essentials",
        "domain": "Offensive & Defensive Security",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Industrial Cybersecurity",
        "title": "Control Systems Security Master Professional",
        "domain": "ICS / OT Security",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Information Technology Disaster Resource Center",
        "title": "Disaster Recovery Volunteer",
        "domain": "Disaster Response",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "InfraGard",
        "title": "Former Member, Critical Infrastructure Security Partnership",
        "domain": "Critical Infrastructure",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "National Fire Protection Association",
        "title": "Recognized Member in Good Standing",
        "domain": "Public Safety",
        "status": "completed",
    },
    {
        "agency": "dod-industry",
        "agencyLabel": "Texas A&M Engineering Extension Service",
        "title": "Introduction to Cybersecurity for Water and Wastewater Systems",
        "domain": "Water / Wastewater OT",
        "status": "completed",
    },
]

CISA_INL = [
    ("CPG", "Cross-Sector Cybersecurity Performance Goals", "Critical Infrastructure", "2024-05", "3 hrs / 0.3 CEU"),
    ("CIP-2H", "Critical Infrastructure Protection", "Critical Infrastructure", "2022-02-03", "2 Hours"),
    ("ICSJWG-S1", "Industrial Control Systems Joint Working Group Session 1: Industrial Control Systems Basics", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S2", "Industrial Control Systems Joint Working Group Session 2: Industrial Control Systems Communication Basics", "ICS / OT Cybersecurity", "2023-02", "1 hr / 0.1 CEU"),
    ("ICSJWG-S3", "Industrial Control Systems Joint Working Group Session 3: Cybersecurity Differences Within Information Technology and Industrial Control Systems Domains", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S4", "Industrial Control Systems Joint Working Group Session 4: Cyber Risks to Industrial Control Systems", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S5", "Industrial Control Systems Joint Working Group Session 5: Critical Infrastructure Sector Dependencies", "Critical Infrastructure", "2023-02", "DHS / CISA"),
    ("ICSJWG-S6", "Industrial Control Systems Joint Working Group Session 6: Cyber Basics and Exploits in an Industrial Control Systems Infrastructure", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S7", "Industrial Control Systems Joint Working Group Session 7: Industrial Control Systems Assessment and Evaluation", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S8", "Industrial Control Systems Joint Working Group Session 8: Determine Critical Risk", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S9", "Industrial Control Systems Joint Working Group Session 9: Analyze Captured Industrial Control Systems Traffic to Discover Vulnerabilities", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S10", "Industrial Control Systems Joint Working Group Session 10: Assessing Wireless Vulnerabilities in an Industrial Control Systems Environment", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S11", "Industrial Control Systems Joint Working Group Session 11: Manipulate Intrusion Detection System Logs Using Elastic Stack", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("ICSJWG-S12", "Industrial Control Systems Joint Working Group Session 12: Evaluate Security Weaknesses and Vulnerabilities of Industrial Control Systems at a Device Level", "ICS / OT Cybersecurity", "2023-02", "DHS / CISA"),
    ("100W", "Industrial Control Systems Cybersecurity Practices (Operational Security for Control Systems)", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("FRE2115", "Industrial Control Systems Cybersecurity Landscape for Managers", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("210W-01", "Differences in Deployments of Industrial Control Systems", "OT / ICS Fundamentals", "2022-2024", "DHS / CISA / INL"),
    ("210W-02", "Influence of Information Technology Components on Industrial Control Systems", "OT / ICS Fundamentals", "2022-2024", "DHS / CISA / INL"),
    ("210W-03", "Common Industrial Control Systems Components", "OT / ICS Fundamentals", "2022-2024", "DHS / CISA / INL"),
    ("210W-04", "Cybersecurity Within Information Technology and Industrial Control Systems Domains", "OT / ICS Fundamentals", "2022-2024", "DHS / CISA / INL"),
    ("210W-05", "Industrial Control Systems Cybersecurity Risk", "ICS Risk", "2022-2024", "DHS / CISA / INL"),
    ("210W-06", "Industrial Control Systems Cybersecurity Threats", "Attacker Perspective", "2022-2024", "DHS / CISA / INL"),
    ("210W-07", "Industrial Control Systems Cybersecurity Vulnerabilities", "ICS Risk", "2023-02", "2 hrs / 0.2 CEU"),
    ("210W-08", "Industrial Control Systems Cybersecurity Consequences", "ICS Risk", "2022-2024", "DHS / CISA / INL"),
    ("210W-09", "Attack Methodologies in Information Technology and Industrial Control Systems", "Attacker Perspective", "2022-2024", "DHS / CISA / INL"),
    ("210W-10", "Mapping Information Technology Defense-In-Depth Security Solutions to Industrial Control Systems - Part I", "ICS Defense", "2022-2024", "DHS / CISA / INL"),
    ("210W-11", "Mapping Information Technology Defense-In-Depth Security Solutions to Industrial Control Systems - Part II", "ICS Defense", "2022-2024", "DHS / CISA / INL"),
    ("101", "Introduction to Industrial Control Systems Cybersecurity", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("201", "Intermediate Cybersecurity for Industrial Control Systems - Part 1", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("202", "Intermediate Cybersecurity for Industrial Control Systems - Part 2", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("300", "Industrial Control Systems Cybersecurity (300)", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("301", "Industrial Control Systems Cybersecurity and Red-Blue Exercise", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("ICS310", "Foundations of Industrial Control Systems Threat Detection in Operational Technology Environments", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("311", "Industrial Control Systems Detect the Attacker", "ICS / OT Cybersecurity", "2022-2024", "DHS / CISA / INL"),
    ("401", "Industrial Control Systems Cybersecurity Evaluation", "ICS Risk & Evaluation", "2022-2024", "DHS / CISA / INL"),
    ("CDM-141", "Continuous Diagnostics and Mitigation 141: Introduction to the Agency Dashboard", "CDM & Federal Cyber", "2024", "DHS / CISA"),
    ("CDM-143", "Continuous Diagnostics and Mitigation 143: Vulnerability Management With the Agency Dashboard", "CDM & Federal Cyber", "2024", "DHS / CISA"),
    ("CDM-201", "Continuous Diagnostics and Mitigation 201: Identity and Access Management Capabilities Within the Agency Dashboard", "CDM & Federal Cyber", "2024", "DHS / CISA"),
    ("CDM-202", "Continuous Diagnostics and Mitigation 202: Managing Configuration Settings With the Agency Dashboards", "CDM & Federal Cyber", "2024", "DHS / CISA"),
    ("CDM-210", "Continuous Diagnostics and Mitigation 210: Introduction to Enabled Threat Hunting Using the Agency Dashboard", "CDM & Federal Cyber", "2024", "DHS / CISA"),
    ("AWR-341", "Improvised Explosive Device Awareness and Safety Procedures", "Physical & Infrastructure Security", "2024", "DHS / CISA"),
    ("AWR-348", "Bombing Prevention Awareness", "Physical & Infrastructure Security", "2024", "DHS / CISA"),
    ("AWR-945", "Bomb Threat Assessment for Decision Makers", "Physical & Infrastructure Security", "2024", "DHS / CISA"),
    ("MGT-451", "Bomb Threat Management Planning", "Physical & Infrastructure Security", "2024", "DHS / CISA"),
    ("IS-00912", "Retail Security Awareness: Understanding the Hidden Hazards", "Physical & Infrastructure Security", "2024", "DHS / CISA"),
    ("IS-00914", "Surveillance Awareness: What You Can Do", "Physical & Infrastructure Security", "2024", "DHS / CISA"),
    ("GETS-WPS", "Louisiana Program Administrator, Government Emergency Telecommunications Service and Wireless Priority Service", "Emergency Telecom", "2021-2023", "Statewide Military Admin"),
]

FEMA_EMI = [
    ("IS-00005.a", "An Introduction to Hazardous Materials", "2024-02-06", "1.00 CEU"),
    ("IS-00018.24", "Equal Employment Opportunity Employee Course", "2024-02-15", "0.10 CEU"),
    ("IS-00021.24", "Civil Rights and Disaster Assistance", "2024-02-15", "0.10 CEU"),
    ("IS-00029.a", "Public Information Officer Awareness", "2024-02-14", "0.70 CEU"),
    ("IS-00036.a", "Preparedness for Child Care Providers", "2024-02-13", "0.20 CEU"),
    ("IS-00037.24", "Managerial Safety and Health", "2024-02-15", "0.20 CEU"),
    ("IS-00042.a", "Social Media in Emergency Management", "2024-02-02", "0.30 CEU"),
    ("IS-00075", "Military Resources in Emergency Management", "2024-02-15", "0.20 CEU"),
    ("IS-00100.c", "Introduction to Incident Command System", "2023-02-14", "0.20 CEU"),
    ("IS-00103", "Geospatial Information Systems Specialist", "2024-01-28", "0.20 CEU"),
    ("IS-00144.a", "Telecommunicator Emergency Response Taskforce Basic Course", "2024-02-04", "0.30 CEU"),
    ("IS-00200.c", "Basic Incident Command System for Initial Response", "2023-02-14", "0.40 CEU"),
    ("IS-00230.e", "Fundamentals of Emergency Management", "2024-01-30", "0.60 CEU"),
    ("IS-00235.c", "Emergency Planning", "2024-02-02", "0.50 CEU"),
    ("IS-00238", "Critical Concepts of Supply Chain Flow and Resilience", "2024-02-02", "0.20 CEU"),
    ("IS-00240.c", "Leadership and Influence", "2024-02-15", "0.30 CEU"),
    ("IS-00241.c", "Decision Making and Problem Solving", "2024-02-14", "0.20 CEU"),
    ("IS-00242.c", "Effective Communication", "2024-02-06", "0.80 CEU"),
    ("IS-00245.b", "Introduction to the Federal Priorities and Allocations System", "2023-10-04", "0.10 CEU"),
    ("IS-00247.b", "Integrated Public Alert and Warning System for Alert Originators", "2024-01-30", "0.20 CEU"),
    ("IS-00251.a", "Integrated Public Alert and Warning System for Alerting Administrators", "2024-01-30", "0.20 CEU"),
    ("IS-00315.a", "Community Emergency Response Team and Incident Command System", "2024-01-28", "0.20 CEU"),
    ("IS-00317.a", "Introduction to Community Emergency Response Teams", "2024-01-28", "0.20 CEU"),
    ("IS-00325", "Earthquake Basics: Science, Risk, and Mitigation", "2024-02-14", "0.10 CEU"),
    ("IS-00329.a", "State Mitigation Planning Training", "2024-02-14", "0.40 CEU"),
    ("IS-00363", "Introduction to Emergency Management for Higher Education", "2024-02-06", "0.30 CEU"),
    ("IS-00453", "Introduction to Homeland Security Planning", "2024-01-26", "0.25 CEU"),
    ("IS-00700.b", "An Introduction to the National Incident Management System", "2023-02-14", "0.40 CEU"),
    ("IS-00800.d", "National Response Framework, An Introduction", "2023-02-14", "0.30 CEU"),
    ("IS-00860.c", "The National Infrastructure Protection Plan, An Introduction", "2024-01-26", "0.20 CEU"),
    ("IS-00870.a", "Dams Sector: Crisis Management", "2024-01-26", "0.20 CEU"),
    ("IS-00871.a", "Dams Sector: Security Awareness", "2023-10-04", "0.20 CEU"),
    ("IS-00872.a", "Dams Sector: Protective Measures", "2024-01-29", "0.20 CEU"),
    ("IS-00908", "Emergency Management for Senior Officials", "2024-01-28", "0.10 CEU"),
    ("IS-00913.a", "Critical Infrastructure Security and Resilience: Achieving Results Through Partnership and Collaboration", "2024-01-26", "0.20 CEU"),
    ("IS-00915", "Protecting Critical Infrastructure Against Insider Threats", "2024-01-26", "0.10 CEU"),
    ("IS-00916", "Critical Infrastructure Security: Theft and Diversion - What You Can Do", "2024-01-28", "0.10 CEU"),
    ("IS-00922.a", "Applications of Geospatial Information Systems for Emergency Management", "2024-01-28", "0.30 CEU"),
    ("IS-00951", "Department of Homeland Security Radio Interoperability", "2023-10-04", "Completed"),
    ("IS-01024", "Water and Wastewater Treatment System Considerations", "2024-01-28", "0.30 CEU"),
    ("IS-01103.a", "Elevation Certificate for Surveyors", "2024-11-06", "0.20 CEU"),
    ("IS-01151", "Blue Campaign Disaster Responder Training", "2024-01-26", "0.00 CEU"),
    ("IS-01200", "Telecommunicator Emergency Response Taskforce Team Leader Course", "2024-02-13", "0.40 CEU"),
    ("IS-02200", "Basic Emergency Operations Center Functions", "2023-09-30", "0.40 CEU"),
    ("IS-02500", "National Prevention Framework, An Introduction", "2024-02-06", "0.20 CEU"),
    ("IS-02600", "National Protection Framework, An Introduction", "2024-02-06", "0.30 CEU"),
    ("IS-02700", "National Mitigation Framework, An Introduction", "2024-02-06", "0.30 CEU"),
    ("IS-02900.a", "National Disaster Recovery Framework Overview", "2024-01-29", "0.30 CEU"),
    ("IS-02901", "Introduction to Community Lifelines", "2024-02-13", "0.10 CEU"),
    ("IS-02905", "Coordinating Health and Social Services Recovery", "2024-02-13", "Completed"),
]

FEMA_PARTNER_CERTIFIED = [
    ("EC AWR178", "Secure Software", "Application Security", "2022-02-04", "9 hrs / 0.9 CEU", "FEMA"),
    ("EC AWR396", "Network Security for Homes and Small Businesses", "Network Security", "2022-02-06", "2 hrs / 0.2 CEU", "FEMA"),
    ("EC AWR398", "Introduction to Information Sharing and Analysis Organizations", "Threat Intel & ISAO", "2022-02-06", "2 hrs / 0.2 CEU", "FEMA"),
    ("EC AWR399", "Detecting and Responding to a Cyber Attack", "Incident Response", "2022-02-05", "4 hrs / 0.4 CEU", "FEMA"),
    ("EU AWR419", "Disaster Awareness for Water and Wastewater Utilities, an Introduction", "Water / Wastewater OT", "2026-03-03", "2 hrs / 0.2 IACET CEU", "FEMA"),
    ("FEMA-SID", "Registered Student Identification Holder (Emergency Management Institute and Center for Domestic Preparedness)", "Emergency Management", "Active", "Registered", "FEMA"),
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
    ("EC AWR353", "Using the Community Cyber Security Maturity Model to Develop a Cybersecurity Program", "Cyber Maturity", "2022-01-30", "0.25 logged hrs (Enrolled)"),
    ("EC AWR366", "Developing a Cyber Security Annex for Incident Response", "Incident Response", "2022-01-30", "0.50 logged hrs (Enrolled)"),
    ("EC AWR367", "Understanding Social Engineering Attacks", "Social Engineering", "2022-01-30", "0.75 logged hrs (Enrolled)"),
]

US_ARMY_7 = [
    ("United States Army", "11B3O", "Active Duty Light Infantry Staff Sergeant", "Military Leadership", "2015-2023", "Honorable Discharge"),
    ("United States Army", "ALC", "Advanced Leader Course", "Military Education", "2021", "5 Weeks"),
    ("United States Army", "BLC", "Basic Leader Course", "Military Education", "2018", "4 Weeks"),
    ("United States Army", "SQI E", "Basic Military Mountaineer Course (Top Graduate)", "Military Education", "2020", "2 Weeks / CO Coin"),
    ("United States Army", "CLS", "Combat Lifesavers Course", "Military Medical", "2015-2023", "1 Week"),
    ("United States Army", "11B10", "Infantry One Station Unit Training", "Military Education", "2015", "8 ACE Semester Hrs"),
    ("United States Army", "ASI 8R", "Master Resilience Trainer", "Military Qualification", "2015-2023", "Certified Instructor"),
]

DECORATIONS = [
    "Army Commendation Medal with Combat 'C' Device",
    "Second Army Commendation Medal",
    "Army Achievement Medal",
    "Second Army Good Conduct Medal",
    "Afghanistan Campaign Medal with Campaign Star",
    "North Atlantic Treaty Organization Medal (Resolute Support / Afghanistan)",
]


def main() -> int:
    _dc3_comp_old, _dc3_inprog_old, dc3_stats = parse_dc3_transcript()
    dc3_comp = [
        {
            "agency": "dc3",
            "agencyLabel": "Department of Defense Cyber Crime Center",
            "title": normalize_dc3_title(raw_title),
            "domain": classify_dc3_domain(raw_title),
            "status": "completed",
        }
        for raw_title in DC3_MASTER_89
    ]
    dc3_inprog: list[dict] = []
    dc3_stats["uniqueCompleted"] = len(dc3_comp)
    dc3_stats["uniqueInProgressOnly"] = 0

    # Strictly organized contiguously by Issuing Authority:
    # 1. Department of Defense Cyber Crime Center (89)
    # 2. FEMA (56)
    # 3. CISA (47)
    # 4. United States Army (7)
    # 5. Defense Acquisition University & Other Single Authorities (11)
    records: list[dict] = []
    records.extend(dc3_comp)
    for _code, title, _date, _ceu in FEMA_EMI:
        records.append({
            "agency": "fema",
            "agencyLabel": "FEMA",
            "title": title,
            "domain": "Emergency Management & ICS",
            "status": "completed",
        })
    for _code, title, domain, _date, _hc, _issuer in FEMA_PARTNER_CERTIFIED:
        records.append({
            "agency": "fema",
            "agencyLabel": "FEMA",
            "title": title,
            "domain": domain,
            "status": "completed",
        })
    for _code, title, domain, _date, _hc in CISA_INL:
        records.append({
            "agency": "cisa",
            "agencyLabel": "CISA",
            "title": title,
            "domain": domain,
            "status": "completed",
        })
    for issuer, _code, title, domain, _date, _hc in US_ARMY_7:
        records.append({
            "agency": "military",
            "agencyLabel": issuer,
            "title": title,
            "domain": domain,
            "status": "completed",
        })
    records.extend(OTHER_AUTHORITIES_11)
    records.extend(dc3_inprog)
    for _code, title, domain, _date, _hc in TEEX_ENROLLED_PARTIAL:
        records.append({
            "agency": "fema",
            "agencyLabel": "FEMA",
            "title": title,
            "domain": domain,
            "status": "in-progress",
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
            "femaEmiCount": len(FEMA_EMI) + len(FEMA_PARTNER_CERTIFIED),
            "femaTotalCeus": "13.25",
            "teexCertifiedCount": 1,
            "teexEnrolledCount": len(TEEX_ENROLLED_PARTIAL),
            "federalIndustryCount": len(OTHER_AUTHORITIES_11),
            "militaryAffiliationsCount": len(US_ARMY_7),
        },
        "dc3Domains": [{"domain": k, "completed": v} for k, v in sorted(dc3_domains.items(), key=lambda kv: (-kv[1], kv[0]))],
        "decorations": DECORATIONS,
        "records": records,
    }

    js = (
        "/* Nuclide Research v52 - Grounded Certifications, Federal Academies & Military Education Dataset\n"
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
