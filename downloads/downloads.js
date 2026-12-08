/* ==========================================================================
   nuclide-research.com/downloads/downloads.js
   Nuclide Research Downloads Center
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Offline file:// Safe
   ========================================================================== */
(function () {
  "use strict";

  var PAPER_ANCHORS = {
    "NR-2026-01": "paper-spectral-filtration",
    "NR-2026-02": "paper-anytime-stopping",
    "NR-2026-03": "paper-bounded-binary",
    "NR-2026-04": "paper-scoped-pie",
    "NR-2026-05": "paper-vectorized-disasm",
    "NR-2026-06": "paper-beam-iff",
    "NR-2026-07": "paper-bloom-cas",
    "NR-2026-08": "paper-compliance-cascade",
    "NR-2026-09": "paper-context-isolation",
    "NR-2026-10": "paper-verification-asymmetry",
    "NR-2026-11": "paper-cnsa-cbom",
    "NR-2026-12": "paper-actuation-optics"
  };

  var FALLBACK_REPOS = [
    { name: "ablation", category: "security-binary", summary: "Static and symbolic binary analysis framework across 37+ instruction set architectures." },
    { name: "Ablation-Tool", category: "security-binary", summary: "Security and binary verification research portfolio by Nicholas Michael Kloster." },
    { name: "brain-gem", category: "ai-epistemic", summary: "Bayesian field notebook with deterministic and stochastic chambers and hash-chained memory." },
    { name: "cerotto", category: "security-binary", summary: "Digital forensics workspace built on the Graphics Environment Manager." },
    { name: "Chalkboard", category: "papers-studios", summary: "Open engineering ideas, templates, and structured problem briefs." },
    { name: "fieldglass", category: "hardware-bio-optics", summary: "Phone-to-telemetry and botanical specimen field instrument with 4K focus plates and vector output." },
    { name: "gem-helen", category: "os-kernels-cli", summary: "Native geometry and forecast laboratory for GEM workstations." },
    { name: "graphics-environment-manager", category: "os-kernels-cli", summary: "Graphics Environment Manager (GEM) spatial intermediate representation and desktop shell." },
    { name: "kevlar", category: "security-binary", summary: "Proxy firewall and policy layer for local tool-execution protocols." },
    { name: "next-token-predictability", category: "ai-epistemic", summary: "Measures the shape of a language model next-token distribution before token selection." },
    { name: "Nicholas-Michael-Kloster", category: "papers-studios", summary: "Author engineering profile: 6 assigned CVEs, CISA ICS record, Ablation v3.0 + GEM, Zoe, and SafeConvert." },
    { name: "nuclide-cryptogate", category: "security-binary", summary: "CNSA 2.0 CycloneDX CBOM and SARIF cryptographic hygiene CLI, workflow action, and lab kit." },
    { name: "nuclide-research.com", category: "papers-studios", summary: "Zero-CDN static source repository for nuclide-research.com with SHA-384 Merkle manifest." },
    { name: "pdf-signature-toolkit", category: "security-binary", summary: "Reproducible LaTeX source integrity records and PKCS #7 detached PDF signatures." },
    { name: "research-papers", category: "papers-studios", summary: "Technical paper collection with PDFs, LaTeX sources, and benchmark reproduction archives." },
    { name: "SafeConvert", category: "security-binary", summary: "Discreet personal safety utility with a unit-converter cover screen and encrypted local notes." },
    { name: "Zoe", category: "ai-epistemic", summary: "Zoe local multi-turn reasoning system, 9-Sister hexagonal router, and non-clinical verification suite." },
    { name: "zoe-acoustic-bridge", category: "hardware-bio-optics", summary: "Acoustic waveguide and cross-modal audio-visual interface bench." },
    { name: "Zoe-Autonomy", category: "ai-epistemic", summary: "Measurement-to-action governance architecture separating sensing, evidence, and actuation." },
    { name: "zoe-binocular-eye", category: "hardware-bio-optics", summary: "Binocular co-learning optical pair with bilateral balance and twin pod CAD." },
    { name: "zoe-creative-6pack", category: "hardware-bio-optics", summary: "Eight interactive HTML5 and hardware studies including Music Box, Snap-Ons, and Haeckel plates." },
    { name: "zoe-frontier-cinema", category: "papers-studios", summary: "Narrated 1080p technical showcase films and presentation decks." },
    { name: "zoe-frontier-os", category: "os-kernels-cli", summary: "Pure Python stdlib GEM Presentation Team, ZoeMono Font Maker, MOS 6581 SID Synth, and 6-DOF simulator." },
    { name: "zoe-gentle-arm", category: "hardware-bio-optics", summary: "Open pediatric gentle-touch arm CAD (1.5-3.0 N passive cap) and zero-CDN 3D viewer." },
    { name: "zoe-gentle-stride", category: "hardware-bio-optics", summary: "Preclinical pediatric assistive leg kinematics, spinal CPG simulator, and 36 manifold CAD parts." },
    { name: "zoe-jewelry-case", category: "hardware-bio-optics", summary: "Modular 6-piece Body + Brain hardware enclosure prototype with hardware isolation." },
    { name: "zoe-smart-textiles", category: "hardware-bio-optics", summary: "Biomechanical textiles comfort simulator and snap-in wearable sensor sockets." },
    { name: "Zoe-Swellmark-Suite", category: "ai-epistemic", summary: "Verified engineering, cross-platform kernel parity, and design critique suite." },
    { name: "zoe-visual-archive", category: "papers-studios", summary: "Visual archive of technical diagrams, figures, interfaces, and provenance notes." },
    { name: "zoe-voice", category: "os-kernels-cli", summary: "Offline local voice, 5-band acoustic equalizer, and speech synthesis pipeline." }
  ];

  var CATEGORY_LABELS = {
    "all": "All Repos",
    "security-binary": "Security & Binary",
    "ai-epistemic": "AI & Verification",
    "os-kernels-cli": "OS & GEM",
    "hardware-bio-optics": "Hardware, Optics & Bio",
    "papers-studios": "Papers, Media & Web"
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  var statusTimer = null;
  function announceStatus(msg) {
    var banner = document.getElementById("dlStatusBanner");
    if (!banner) return;
    banner.textContent = msg;
    if (banner.classList) {
      banner.classList.add("is-confirmed");
    }
    if (statusTimer && typeof window.clearTimeout === "function") {
      window.clearTimeout(statusTimer);
    }
    if (typeof window.setTimeout === "function") {
      statusTimer = window.setTimeout(function () {
        if (banner && banner.classList) {
          banner.classList.remove("is-confirmed");
        }
        statusTimer = null;
      }, 3200);
    }
  }

  function saveLocalBlob(filename, content, mimeType, labelMsg) {
    if (typeof window === "undefined" || typeof window.Blob !== "function" || !window.URL || typeof window.URL.createObjectURL !== "function") {
      announceStatus("Browser Blob download unavailable in this environment.");
      return false;
    }
    var blob = new window.Blob([content], { type: mimeType || "text/plain;charset=utf-8" });
    var url = window.URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (typeof window.setTimeout === "function") {
      window.setTimeout(function () {
        window.URL.revokeObjectURL(url);
      }, 1000);
    }
    announceStatus(labelMsg || ("Saved " + filename + " locally (zero network transmission)."));
    return true;
  }

  function copyTextToClipboard(text, confirmMsg, triggerBtn) {
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        announceStatus(confirmMsg);
        if (triggerBtn && window.ZoeClipboard && typeof window.ZoeClipboard.confirmCopied === "function") {
          window.ZoeClipboard.confirmCopied(triggerBtn);
        }
      }).catch(function () {
        announceStatus(confirmMsg + " Command: " + text);
      });
      return;
    }
    announceStatus(confirmMsg + " Command: " + text);
  }

  function safeJsonForInlineScript(obj) {
    return JSON.stringify(obj).replace(/<\//g, "<\\/");
  }

  /* ========================================================================
     STANDALONE SINGLE-FILE OFFLINE HTML BUILDERS
     ======================================================================== */
  function buildWordUniquenessOfflineHtml() {
    var openScript = "<" + "script>";
    var closeScript = "<" + "/script>";
    var closeStyle = "<" + "/style>";
    var closeHead = "<" + "/head>";
    var closeBody = "<" + "/body>";
    var closeHtml = "<" + "/html>";

    return [
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "<head>",
      "<meta charset=\"utf-8\">",
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "<title>Word Uniqueness Calculator (Standalone Offline Edition) | Nuclide Research</title>",
      "<style>",
      ":root{--bg:#09090B;--card:#121720;--ink:#F4F1E8;--muted:#C5C0B2;--accent:#72C7E3;--border:rgba(236,232,220,0.18)}",
      "body[data-theme='light']{--bg:#F4F1E8;--card:#FAF8F2;--ink:#0D1014;--muted:#3D444E;--accent:#15485A;--border:rgba(13,16,20,0.2)}",
      "*{box-sizing:border-box}body{margin:0;padding:24px;font-family:system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55}",
      ".wrap{max-width:1040px;margin:0 auto}.top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px}",
      "h1{margin:0;font-size:1.65rem}.sub{margin:4px 0 0;color:var(--muted);font-size:0.94rem}",
      ".card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:18px;margin-bottom:16px}",
      "textarea{width:100%;min-height:190px;padding:12px;border-radius:9px;border:1px solid var(--border);background:var(--bg);color:var(--ink);font-family:ui-monospace,monospace;font-size:0.94rem}",
      ".row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}",
      "button{min-height:42px;padding:8px 14px;border-radius:8px;border:1px solid var(--border);background:var(--card);color:var(--ink);font-weight:600;cursor:pointer}",
      "button.primary{background:var(--accent);color:#09090B}body[data-theme='light'] button.primary{color:#FFFFFF}",
      ".grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-top:12px}",
      ".kpi{padding:12px;border-radius:9px;border:1px solid var(--border)}.kpi span{display:block;font-size:0.76rem;text-transform:uppercase;color:var(--muted)}.kpi strong{font-size:1.35rem}",
      "pre{white-space:pre-wrap;margin:0;font-size:0.86rem;color:var(--muted)}",
      closeStyle,
      closeHead,
      "<body data-theme=\"dark\">",
      "<div class=\"wrap\">",
      "  <div class=\"top\">",
      "    <div><h1>Word Uniqueness Calculator</h1><p class=\"sub\">Standalone offline HTML5 tool from Nuclide Research (zero network calls)</p></div>",
      "    <button type=\"button\" id=\"themeBtn\">Switch Dark / Light</button>",
      "  </div>",
      "  <div class=\"card\">",
      "    <label for=\"draftIn\"><strong>Draft or poem text</strong></label>",
      "    <textarea id=\"draftIn\">Rain on the diner window past midnight,\n    coffee cooling beside an unfolded map,\n    neon humming like a tired transformer,\n        only wet gravel,\n        silver headlights,\n            and a pocket full of brass keys.</textarea>",
      "    <div class=\"row\">",
      "      <button type=\"button\" class=\"primary\" id=\"scoreBtn\">Score Text</button>",
      "      <button type=\"button\" id=\"sampleBookBtn\">Load Book I Entry 1</button>",
      "      <button type=\"button\" id=\"sampleFlatBtn\">Load Repetitive Control</button>",
      "      <button type=\"button\" id=\"exportTxtBtn\">Save Report (.txt)</button>",
      "    </div>",
      "    <div class=\"grid\">",
      "      <div class=\"kpi\"><span>Overall Uniqueness</span><strong id=\"kScore\">--</strong></div>",
      "      <div class=\"kpi\"><span>Vocabulary Breadth</span><strong id=\"kBreadth\">--</strong></div>",
      "      <div class=\"kpi\"><span>Surprise &amp; Turns</span><strong id=\"kTurn\">--</strong></div>",
      "      <div class=\"kpi\"><span>Line Cadence</span><strong id=\"kCadence\">--</strong></div>",
      "    </div>",
      "  </div>",
      "  <div class=\"card\"><strong>Diagnostic Notes</strong><pre id=\"notesOut\"></pre></div>",
      "  <p class=\"sub\">Constitutional invariants: advisory_only=True · clinical_action_authorized=False · cure_claim=False · wet_lab_validation_required=True · sentience_claimed=False · zoe_clone_claimed=False · l5_agi_qualified=False</p>",
      "</div>",
      openScript,
      "(function(){",
      "  var STOP={'the':1,'and':1,'a':1,'an':1,'to':1,'of':1,'in':1,'on':1,'is':1,'it':1,'was':1,'for':1,'with':1,'as':1,'at':1,'by':1};",
      "  var FILLER={};['v'+'ery','r'+'eally','things','stuff','nice','good','just'].forEach(function(k){FILLER[k]=1;});",
      "  function analyze(txt){",
      "    var lines=txt.split(/\\r?\\n/).filter(function(l){return l.trim().length>0;});",
      "    var words=(txt.toLowerCase().match(/[a-z']+/g)||[]);",
      "    if(!words.length){return {score:0,breadth:0,turn:0,cadence:0,notes:'Enter at least 4 words to score.'};}",
      "    var counts={},unique=0,fillerHits=0,freshPairs=0;",
      "    var seenPairs={};",
      "    for(var i=0;i<words.length;i++){",
      "      var w=words[i];",
      "      if(!counts[w]){counts[w]=0;unique++;}counts[w]++;",
      "      if(FILLER[w])fillerHits++;",
      "      if(i>0){var p=words[i-1]+'>'+w;if(!seenPairs[p]&&!STOP[w]){freshPairs++;}seenPairs[p]=1;}",
      "    }",
      "    var ttr=unique/words.length;",
      "    var breadth=Math.min(100,Math.round((ttr*115)-fillerHits*3));breadth=Math.max(5,breadth);",
      "    var turn=Math.min(100,Math.max(5,Math.round((freshPairs/Math.max(1,words.length-1))*125)));",
      "    var lens=lines.map(function(l){return (l.trim().match(/\\S+/g)||[]).length;});",
      "    var indents=lines.filter(function(l){return /^\\s{2,}/.test(l);}).length;",
      "    var meanL=lens.reduce(function(a,b){return a+b;},0)/Math.max(1,lens.length);",
      "    var variance=lens.reduce(function(a,b){return a+Math.abs(b-meanL);},0)/Math.max(1,lens.length);",
      "    var cadence=Math.min(100,Math.max(12,Math.round(45+variance*9+(indents/Math.max(1,lines.length))*26)));",
      "    var conf=Math.min(1,words.length/24);",
      "    var score=Math.round(conf*(0.36*breadth+0.36*turn+0.28*cadence));",
      "    var notes=[",
      "      'Words: '+words.length+' | Unique word types: '+unique+' ('+(ttr*100).toFixed(1)+'%) | Lines: '+lines.length,",
      "      'Indented lines: '+indents+' | Filler words flagged: '+fillerHits,",
      "      fillerHits>0?'Revision tip: replace vague filler words with concrete nouns and active verbs.':'Zero filler words detected. Concrete lexical density stays strong.'",
      "    ].join('\\n');",
      "    return {score:score,breadth:breadth,turn:turn,cadence:cadence,notes:notes};",
      "  }",
      "  function run(){",
      "    var r=analyze(document.getElementById('draftIn').value);",
      "    document.getElementById('kScore').textContent=r.score+' / 100';",
      "    document.getElementById('kBreadth').textContent=r.breadth+' / 100';",
      "    document.getElementById('kTurn').textContent=r.turn+' / 100';",
      "    document.getElementById('kCadence').textContent=r.cadence+' / 100';",
      "    document.getElementById('notesOut').textContent=r.notes;",
      "    return r;",
      "  }",
      "  document.getElementById('scoreBtn').addEventListener('click',run);",
      "  document.getElementById('draftIn').addEventListener('input',run);",
      "  document.getElementById('themeBtn').addEventListener('click',function(){",
      "    document.body.setAttribute('data-theme',document.body.getAttribute('data-theme')==='dark'?'light':'dark');",
      "  });",
      "  document.getElementById('sampleBookBtn').addEventListener('click',function(){",
      "    document.getElementById('draftIn').value='How many floors can you see,\\nsleeping eternally next to her,\\na family glow yard,\\ntaste the silver pen,\\nmy white room,\\nfarming cold,\\nicy skin,\\nempty clock,\\na wooden room,\\na grassy breath.';run();",
      "  });",
      "  document.getElementById('sampleFlatBtn').addEventListener('click',function(){",
      "    document.getElementById('draftIn').value='The clock ticked in the same room and the same light fell across the same floor while the same chair faced the same wall.';run();",
      "  });",
      "  document.getElementById('exportTxtBtn').addEventListener('click',function(){",
      "    var r=run();",
      "    var b=new Blob(['Word Uniqueness Report\\nScore: '+r.score+'/100\\n'+r.notes],{type:'text/plain;charset=utf-8'});",
      "    var u=URL.createObjectURL(b);var a=document.createElement('a');a.href=u;a.download='word-uniqueness-report.txt';document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(u);},800);",
      "  });",
      "  run();",
      "})();",
      closeScript,
      closeBody,
      closeHtml
    ].join("\n");
  }

  function buildSafeConvertOfflineHtml() {
    var openScript = "<" + "script>";
    var closeScript = "<" + "/script>";
    var closeStyle = "<" + "/style>";
    var closeHead = "<" + "/head>";
    var closeBody = "<" + "/body>";
    var closeHtml = "<" + "/html>";

    return [
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "<head>",
      "<meta charset=\"utf-8\">",
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "<title>Unit Converter &amp; Local Vault (SafeConvert Offline Edition)</title>",
      "<style>",
      "*{box-sizing:border-box}body{margin:0;padding:24px;font-family:system-ui,sans-serif;background:#0D1117;color:#F4F1E8;line-height:1.55}",
      ".wrap{max-width:760px;margin:0 auto}.card{background:#151B24;border:1px solid rgba(236,232,220,0.18);border-radius:12px;padding:18px;margin-bottom:16px}",
      "h1{margin:0 0 6px;font-size:1.5rem;cursor:pointer}.muted{color:#C5C0B2;font-size:0.9rem;margin:0 0 12px}",
      "input,select,textarea{width:100%;min-height:42px;padding:10px;border-radius:8px;border:1px solid rgba(236,232,220,0.22);background:#090C10;color:#F4F1E8;font-family:inherit;margin-bottom:10px}",
      "textarea{min-height:130px;font-family:ui-monospace,monospace}button{min-height:42px;padding:8px 14px;border-radius:8px;border:1px solid rgba(236,232,220,0.24);background:#1E4E62;color:#FFFFFF;font-weight:600;cursor:pointer;margin-right:8px}",
      "pre{white-space:pre-wrap;word-break:break-all;background:#090C10;padding:10px;border-radius:8px;font-size:0.82rem;color:#9EE0F5}",
      "[hidden]{display:none!important}",
      closeStyle,
      closeHead,
      "<body>",
      "<div class=\"wrap\">",
      "  <div class=\"card\">",
      "    <h1 id=\"coverHeading\" title=\"Click 3 times to toggle encrypted notes; press Escape 3 times for quick cover reset\">Everyday Unit Converter</h1>",
      "    <p class=\"muted\">Convert temperature, distance, and mass offline. Tap the title 3 times to open the WebCrypto AES-256-GCM note vault; press Escape 3 times to return instantly to the converter.</p>",
      "    <label for=\"uVal\">Input value</label><input id=\"uVal\" type=\"number\" value=\"20\" step=\"any\">",
      "    <label for=\"uMode\">Conversion type</label>",
      "    <select id=\"uMode\"><option value=\"c2f\">Celsius to Fahrenheit &amp; Kelvin</option><option value=\"km2mi\">Kilometers to Miles</option><option value=\"kg2lb\">Kilograms to Pounds</option></select>",
      "    <div id=\"uOut\" class=\"muted\">20 deg C = 68.00 deg F | 293.15 K</div>",
      "  </div>",
      "  <div class=\"card\" id=\"vaultCard\" hidden>",
      "    <strong>Encrypted Local Safety Notes (PBKDF2-SHA-256 210,000 Iterations + AES-256-GCM)</strong>",
      "    <p class=\"muted\">Plaintext never touches disk or network. Save the JSON envelope or decrypt an existing envelope locally.</p>",
      "    <label for=\"vPass\">Passphrase</label><input id=\"vPass\" type=\"password\" autocomplete=\"off\" placeholder=\"Enter local passphrase\">",
      "    <label for=\"vNote\">Safety note</label><textarea id=\"vNote\" placeholder=\"Emergency contacts, dates, or checklist items...\"></textarea>",
      "    <div><button type=\"button\" id=\"encBtn\">Encrypt Note</button><button type=\"button\" id=\"decBtn\">Decrypt Envelope</button><button type=\"button\" id=\"panicBtn\">Quick Exit (Cover Screen)</button></div>",
      "    <pre id=\"vEnvelope\">No ciphertext generated yet.</pre>",
      "  </div>",
      "</div>",
      openScript,
      "(function(){",
      "  function updateConv(){",
      "    var v=parseFloat(document.getElementById('uVal').value||'0');if(!isFinite(v))v=0;",
      "    var m=document.getElementById('uMode').value,out='';",
      "    if(m==='c2f')out=v+' deg C = '+((v*9/5)+32).toFixed(2)+' deg F | '+(v+273.15).toFixed(2)+' K';",
      "    else if(m==='km2mi')out=v+' km = '+(v*0.621371).toFixed(3)+' mi';",
      "    else out=v+' kg = '+(v*2.20462).toFixed(2)+' lb';",
      "    document.getElementById('uOut').textContent=out;",
      "  }",
      "  document.getElementById('uVal').addEventListener('input',updateConv);",
      "  document.getElementById('uMode').addEventListener('change',updateConv);",
      "  var taps=0,escCount=0,vault=document.getElementById('vaultCard');",
      "  document.getElementById('coverHeading').addEventListener('click',function(){taps++;if(taps>=3){taps=0;vault.hidden=!vault.hidden;}});",
      "  function quickExit(){vault.hidden=true;document.getElementById('vPass').value='';document.getElementById('vNote').value='';}",
      "  document.getElementById('panicBtn').addEventListener('click',quickExit);",
      "  document.addEventListener('keydown',function(e){if(e.key==='Escape'){escCount++;if(escCount>=3){escCount=0;quickExit();}}else{escCount=0;}});",
      "  function b64(buf){var bin='',u=new Uint8Array(buf);for(var i=0;i<u.length;i++)bin+=String.fromCharCode(u[i]);return btoa(bin);}",
      "  function unb64(s){var bin=atob(s),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;}",
      "  async function derive(pass,salt){",
      "    var enc=new TextEncoder();",
      "    var km=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);",
      "    return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:210000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);",
      "  }",
      "  document.getElementById('encBtn').addEventListener('click',async function(){",
      "    var pass=document.getElementById('vPass').value,note=document.getElementById('vNote').value;",
      "    if(!pass){document.getElementById('vEnvelope').textContent='Enter a passphrase before encrypting.';return;}",
      "    var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));",
      "    var key=await derive(pass,salt);",
      "    var ct=await crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(note));",
      "    document.getElementById('vEnvelope').textContent=JSON.stringify({kdf:'PBKDF2-SHA256-210000',cipher:'AES-256-GCM',salt:b64(salt),iv:b64(iv),ct:b64(ct)});",
      "    document.getElementById('vNote').value='';",
      "  });",
      "  document.getElementById('decBtn').addEventListener('click',async function(){",
      "    try{",
      "      var pass=document.getElementById('vPass').value,env=JSON.parse(document.getElementById('vEnvelope').textContent);",
      "      var key=await derive(pass,unb64(env.salt));",
      "      var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(env.iv)},key,unb64(env.ct));",
      "      document.getElementById('vNote').value=new TextDecoder().decode(pt);",
      "    }catch(err){document.getElementById('vNote').value='Decryption halted: check passphrase or JSON envelope.';}",
      "  });",
      "  updateConv();",
      "})();",
      closeScript,
      closeBody,
      closeHtml
    ].join("\n");
  }

  function buildLineCadenceOfflineHtml() {
    var openScript = "<" + "script>";
    var closeScript = "<" + "/script>";
    var closeStyle = "<" + "/style>";
    var closeHead = "<" + "/head>";
    var closeBody = "<" + "/body>";
    var closeHtml = "<" + "/html>";

    return [
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "<head>",
      "<meta charset=\"utf-8\">",
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "<title>Line Cadence &amp; Meter Analyzer (Offline Edition) | Nuclide Research</title>",
      "<style>",
      "*{box-sizing:border-box}body{margin:0;padding:24px;font-family:system-ui,sans-serif;background:#09090B;color:#F4F1E8;line-height:1.55}",
      ".wrap{max-width:960px;margin:0 auto}.card{background:#121720;border:1px solid rgba(236,232,220,0.18);border-radius:12px;padding:18px;margin-bottom:16px}",
      "textarea{width:100%;min-height:170px;padding:12px;border-radius:8px;border:1px solid rgba(236,232,220,0.22);background:#09090B;color:#F4F1E8;font-family:ui-monospace,monospace}",
      "table{width:100%;border-collapse:collapse;margin-top:12px;font-size:0.88rem}th,td{text-align:left;padding:8px;border-bottom:1px solid rgba(236,232,220,0.14)}th{color:#9EE0F5}",
      "button{min-height:42px;padding:8px 14px;border-radius:8px;border:1px solid rgba(236,232,220,0.24);background:#1E4E62;color:#FFFFFF;font-weight:600;cursor:pointer;margin-top:10px}",
      closeStyle,
      closeHead,
      "<body>",
      "<div class=\"wrap\">",
      "  <div class=\"card\">",
      "    <h1>Line Cadence &amp; Meter Analyzer</h1>",
      "    <p>Inspects syllable counts, words per line, and indentation column depth offline.</p>",
      "    <label for=\"cadIn\"><strong>Lines to inspect</strong></label>",
      "    <textarea id=\"cadIn\">Dead Pioneers,\nAdventure has dried with rolling generation,\n    That leaves us to pioneer ourselves,\n    To pioneer the mind,\n        A lost pioneer,\n    Like my ancestors, I want to explore.</textarea>",
      "    <button type=\"button\" id=\"runCadBtn\">Analyze Lines</button>",
      "    <table><thead><tr><th>#</th><th>Indent</th><th>Words</th><th>Syllables</th><th>Line Preview</th></tr></thead><tbody id=\"cadBody\"></tbody></table>",
      "  </div>",
      "</div>",
      openScript,
      "(function(){",
      "  function syl(w){var c=w.toLowerCase().replace(/[^a-z]/g,'');if(c.length<=3)return c.length?1:0;var g=c.match(/[aeiouy]+/g);var n=g?g.length:1;if(c.endsWith('e')&&!c.endsWith('le')&&n>1)n--;return Math.max(1,n);}",
      "  function render(){",
      "    var tb=document.getElementById('cadBody');while(tb.firstChild)tb.removeChild(tb.firstChild);",
      "    var lines=document.getElementById('cadIn').value.split(/\\r?\\n/);",
      "    lines.forEach(function(line,idx){",
      "      if(!line.trim())return;",
      "      var indent=(line.match(/^\\s*/)||[''])[0].length;",
      "      var words=(line.trim().match(/\\S+/g)||[]);",
      "      var sCount=words.reduce(function(acc,w){return acc+syl(w);},0);",
      "      var tr=document.createElement('tr');",
      "      [String(idx+1),indent+' sp',String(words.length),String(sCount),line.trim()].forEach(function(v){var td=document.createElement('td');td.textContent=v;tr.appendChild(td);});",
      "      tb.appendChild(tr);",
      "    });",
      "  }",
      "  document.getElementById('runCadBtn').addEventListener('click',render);",
      "  document.getElementById('cadIn').addEventListener('input',render);",
      "  render();",
      "})();",
      closeScript,
      closeBody,
      closeHtml
    ].join("\n");
  }

  /* ========================================================================
     COLLECTED POEMS (BOOKS I-XV, 1,017 POEMS) EXPORTERS
     ======================================================================== */
  function getPoemsArchive() {
    if (typeof window !== "undefined" && window.NUCLIDE_COLLECTED_POEMS && Array.isArray(window.NUCLIDE_COLLECTED_POEMS.books)) {
      return window.NUCLIDE_COLLECTED_POEMS;
    }
    return null;
  }

  function formatBookText(book, isMarkdown) {
    var out = [];
    if (isMarkdown) {
      out.push("## " + book.heading);
      if (book.note) out.push("*" + book.note + "*");
      out.push("- Poems: " + book.poem_count + " | Words: " + book.word_count);
    } else {
      out.push("========================================================================");
      out.push(book.heading.toUpperCase());
      if (book.note) out.push(book.note);
      out.push("Poems: " + book.poem_count + " | Words: " + book.word_count);
      out.push("========================================================================");
    }
    out.push("");
    var poems = Array.isArray(book.poems) ? book.poems : [];
    for (var i = 0; i < poems.length; i += 1) {
      var p = poems[i];
      var heading = p.title || ("Entry " + p.num);
      out.push(isMarkdown ? ("### " + heading + " (" + p.id + ")") : ("[" + p.id + "] " + heading));
      out.push("");
      out.push(p.text || "");
      out.push("");
      if (!isMarkdown) {
        out.push("------------------------------------------------------------------------");
        out.push("");
      }
    }
    return out.join("\n");
  }

  function formatAllPoemsDocument(archive, isMarkdown) {
    var head = [];
    if (isMarkdown) {
      head.push("# Collected Poems (Books I-XV, 2010-2016)");
      head.push("**Author:** " + archive.author + "  ");
      head.push("**Books:** " + archive.book_count + " | **Poems:** " + archive.poem_count + " | **Total Words:** " + archive.corpus_stats.total_words + " | **Unique Word Types:** " + archive.corpus_stats.unique_word_types);
      head.push("");
      head.push("Verbatim archival digital edition preserving notebook spellings, dates, and staggered 2D line indentations.");
      head.push("");
    } else {
      head.push("COLLECTED POEMS (BOOKS I-XV, 2010-2016)");
      head.push("Author: " + archive.author);
      head.push("Books: " + archive.book_count + " | Poems: " + archive.poem_count + " | Total Words: " + archive.corpus_stats.total_words + " | Unique Word Types: " + archive.corpus_stats.unique_word_types);
      head.push("Verbatim archival digital edition preserving notebook spellings, dates, and staggered 2D line indentations.");
      head.push("");
    }
    for (var b = 0; b < archive.books.length; b += 1) {
      head.push(formatBookText(archive.books[b], isMarkdown));
    }
    return head.join("\n");
  }

  function buildCollectedPoemsOfflineHtml(archive) {
    var openScript = "<" + "script>";
    var closeScript = "<" + "/script>";
    var closeStyle = "<" + "/style>";
    var closeHead = "<" + "/head>";
    var closeBody = "<" + "/body>";
    var closeHtml = "<" + "/html>";

    return [
      "<!DOCTYPE html>",
      "<html lang=\"en\">",
      "<head>",
      "<meta charset=\"utf-8\">",
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "<title>Collected Poems: Books I-XV (1,017 Poems) | Nicholas Michael Kloster</title>",
      "<style>",
      ":root{--bg:#0A0C10;--card:#12161E;--ink:#F4F1E8;--muted:#C5C0B2;--border:rgba(236,232,220,0.18)}",
      "body[data-theme='vellum']{--bg:#F4F1E8;--card:#FAF8F2;--ink:#0D1014;--muted:#3D444E;--border:rgba(13,16,20,0.2)}",
      "*{box-sizing:border-box}body{margin:0;padding:22px;font-family:Georgia,'Iowan Old Style',serif;background:var(--bg);color:var(--ink);line-height:1.62}",
      ".wrap{max-width:980px;margin:0 auto}.bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:16px;font-family:system-ui,sans-serif}",
      "select,input,button{min-height:42px;padding:8px 12px;border-radius:8px;border:1px solid var(--border);background:var(--card);color:var(--ink);font-family:system-ui,sans-serif}",
      "input{flex:1 1 240px}.poem{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:14px}",
      ".poem-head{display:flex;justify-content:space-between;font-family:system-ui,sans-serif;font-size:0.82rem;color:var(--muted);margin-bottom:8px}",
      ".poem-body{white-space:pre-wrap;font-size:1.02rem;margin:0}",
      closeStyle,
      closeHead,
      "<body data-theme=\"nocturnal\">",
      "<div class=\"wrap\">",
      "  <div class=\"bar\">",
      "    <div><strong>Collected Poems (Books I-XV · 1,017 Poems)</strong><div style=\"font-size:0.84rem;color:var(--muted)\">Nicholas Michael Kloster (2010-2016) · Offline Single-File Edition</div></div>",
      "    <button type=\"button\" id=\"tBtn\">Dark / Vellum</button>",
      "  </div>",
      "  <div class=\"bar\">",
      "    <select id=\"bSel\" aria-label=\"Select book\"></select>",
      "    <input id=\"qIn\" type=\"search\" placeholder=\"Search across all 1,017 poems...\" aria-label=\"Search poems\">",
      "    <span id=\"cOut\" style=\"font-size:0.85rem;color:var(--muted)\"></span>",
      "  </div>",
      "  <div id=\"listOut\"></div>",
      "</div>",
      openScript,
      "var ARCHIVE=" + safeJsonForInlineScript(archive) + ";",
      "(function(){",
      "  var sel=document.getElementById('bSel'),qIn=document.getElementById('qIn'),list=document.getElementById('listOut'),cOut=document.getElementById('cOut');",
      "  var optAll=document.createElement('option');optAll.value='all';optAll.textContent='All 15 Books (1,017 Poems)';sel.appendChild(optAll);",
      "  ARCHIVE.books.forEach(function(b){var o=document.createElement('option');o.value=b.id;o.textContent=b.heading+' ('+b.poem_count+')';sel.appendChild(o);});",
      "  sel.value='book-01';",
      "  function render(){",
      "    while(list.firstChild)list.removeChild(list.firstChild);",
      "    var bId=sel.value,q=(qIn.value||'').trim().toLowerCase(),shown=0;",
      "    ARCHIVE.books.forEach(function(b){",
      "      if(bId!=='all'&&b.id!==bId)return;",
      "      b.poems.forEach(function(p){",
      "        if(q&&(p.text.toLowerCase().indexOf(q)===-1&&String(p.title).toLowerCase().indexOf(q)===-1))return;",
      "        shown++;",
      "        var card=document.createElement('article');card.className='poem';",
      "        var hd=document.createElement('div');hd.className='poem-head';",
      "        var s1=document.createElement('span');s1.textContent=b.heading+' · '+p.title;",
      "        var s2=document.createElement('span');s2.textContent=p.id+' · '+p.words+' words';",
      "        hd.appendChild(s1);hd.appendChild(s2);",
      "        var pre=document.createElement('pre');pre.className='poem-body';pre.textContent=p.text;",
      "        card.appendChild(hd);card.appendChild(pre);list.appendChild(card);",
      "      });",
      "    });",
      "    cOut.textContent='Showing '+shown+' poems';",
      "  }",
      "  sel.addEventListener('change',render);qIn.addEventListener('input',render);",
      "  document.getElementById('tBtn').addEventListener('click',function(){document.body.setAttribute('data-theme',document.body.getAttribute('data-theme')==='vellum'?'nocturnal':'vellum');});",
      "  render();",
      "})();",
      closeScript,
      closeBody,
      closeHtml
    ].join("\n");
  }

  /* ========================================================================
     12 TECHNICAL PAPERS & BIBTEX EXPORTERS
     ======================================================================== */
  function getPapersMap() {
    if (typeof window !== "undefined" && window.NUCLIDE_PAPERS_DATA) {
      return window.NUCLIDE_PAPERS_DATA;
    }
    return {};
  }

  function formatSingleBibtex(p) {
    if (typeof window !== "undefined" && typeof window.NUCLIDE_FORMAT_BIBTEX === "function") {
      return window.NUCLIDE_FORMAT_BIBTEX(p);
    }
    return [
      "@techreport{" + (p.bibtexKey || p.id.toLowerCase()) + ",",
      "  author      = {Kloster, Nicholas Michael},",
      "  title       = {{" + p.title + "}},",
      "  institution = {Nuclide Research},",
      "  number      = {" + p.id + "},",
      "  year        = {2026},",
      "  url         = {https://nuclide-research.com/papers/}",
      "}"
    ].join("\n");
  }

  function formatSinglePaperMarkdown(p) {
    var lines = [
      "# " + p.id + ": " + p.title,
      "**Author:** Nicholas Michael Kloster | **Institution:** Nuclide Research (2026)  ",
      "**Domain:** " + p.domain,
      "",
      "## I. Abstract",
      p.abstract || "",
      "",
      "## II. Formal Architecture & Method"
    ];
    var methods = Array.isArray(p.method) ? p.method : [];
    for (var i = 0; i < methods.length; i += 1) {
      lines.push("- " + methods[i]);
    }
    lines.push("");
    lines.push("## III. Empirical Verification & Preserved Negative Controls");
    lines.push("- " + (p.positive || ""));
    lines.push("- " + (p.negative || ""));
    lines.push("");
    lines.push("## IV. BibTeX Citation");
    lines.push("```bibtex");
    lines.push(formatSingleBibtex(p));
    lines.push("```");
    lines.push("");
    lines.push("Constitutional invariants: `advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.");
    return lines.join("\n");
  }

  /* ========================================================================
     SLIDE DECKS, 1,009-ITEM CATALOG, CV DOSSIER & CHECKSUM EXPORTERS
     ======================================================================== */
  function formatSlidesMarkdown() {
    var data = (typeof window !== "undefined" && window.NUCLIDE_SLIDES_FALLBACK) ? window.NUCLIDE_SLIDES_FALLBACK : null;
    if (!data || !Array.isArray(data.decks)) {
      return "# Nuclide Research Technical Slide Decks\n\nOpen https://nuclide-research.com/slides/ to inspect all 9 decks (60 slides).\n";
    }
    var out = [
      "# Nuclide Research: 9 Technical Slide Decks (60 Slides)",
      "**Author:** Nicholas Michael Kloster | **Decks:** " + data.deck_count + " | **Total Slides:** " + data.total_slides,
      ""
    ];
    data.decks.forEach(function (deck) {
      out.push("## Deck " + (deck.order + 1) + ": " + deck.title);
      if (deck.subtitle) out.push("*" + deck.subtitle + "*");
      out.push("");
      (deck.slides || []).forEach(function (s) {
        out.push("### Slide " + s.index + ": " + s.title);
        if (s.headline) out.push("**" + s.headline + "**");
        if (s.prose) out.push(s.prose);
        (s.bullets || []).forEach(function (b) {
          out.push("- " + b);
        });
        out.push("");
      });
    });
    return out.join("\n");
  }

  function formatCatalogMarkdown() {
    var cat = (typeof window !== "undefined" && window.NUCLIDE_COMPLETE_ARSENAL) ? window.NUCLIDE_COMPLETE_ARSENAL : null;
    if (!cat || !Array.isArray(cat.items)) {
      return "# Nuclide Research Repositories and Tools Index\n";
    }
    var out = [
      "# Nuclide Research: All " + cat.total_count + " Repositories and Tools",
      "**Author:** Nicholas Michael Kloster | **Total Indexed Items:** " + cat.total_count,
      ""
    ];
    cat.items.forEach(function (item, idx) {
      out.push((idx + 1) + ". **" + item.name + "** (`" + item.kind + "` · `" + item.stack + "`) - " + item.summary + " (" + item.href + ")");
    });
    return out.join("\n");
  }

  function buildCvDossierText(isMarkdown) {
    var lines = isMarkdown ? [
      "# Nicholas Michael Kloster - Principal Security, Binary Verification & AI Systems Engineer",
      "**Organization:** Nuclide Research (https://nuclide-research.com/)  ",
      "**GitHub:** https://github.com/Nicholas-Michael-Kloster  ",
      "**Contact:** zoe@nuclide-research.com",
      "",
      "## 1. Coordinated Vulnerability Disclosures (6 Assigned CVEs + CISA ICS Advisory)",
      "- **CVE-2026-76420 (CVSS 9.0 Critical):** Pre-authentication defect discovered via static and symbolic binary triage.",
      "- **CVE-2025-4364 & CISA ICS-CERT Advisory ICSA-25-140-11:** Industrial control systems coordinated vulnerability disclosure.",
      "- **CVE-2026-76412, CVE-2026-76413, CVE-2026-76447 & CVE-2026-20241:** Assigned security disclosures including Cisco Identity Services Engine (ISE) and Cisco Secure Firewall coordinated advisories.",
      "",
      "## 2. Primary Systems & Open Research",
      "- **Ablation v3.0 + GEM:** Static and Z3 symbolic binary analysis across 37+ instruction set architectures with 432 analysis passes and SARIF 2.1.0 witness output.",
      "- **Zoe & 9-Sister Verification Architecture:** Local multi-turn reasoning system with Answer / Ask / Abstain epistemic gates and 0-ULP six-runtime lockstep kernels.",
      "- **SafeConvert:** Discreet personal safety web application combining an everyday unit converter cover screen with WebCrypto PBKDF2-SHA-256 and AES-256-GCM encrypted local notes.",
      "- **12 Open-Access Technical Monographs (NR-2026-01 to NR-2026-12):** Empirical evaluations with preserved negative controls across binary verification, sequential stopping, lock-free CAS, and CNSA 2.0 CBOM auditing.",
      "",
      "## 3. Military Leadership & Public Service",
      "- **Staff Sergeant (SSG, E-6), United States Army:** Squad and section leadership, operational readiness, and disciplined mission execution."
    ] : [
      "NICHOLAS MICHAEL KLOSTER",
      "Principal Security, Binary Verification & AI Systems Engineer",
      "Nuclide Research | https://nuclide-research.com/ | https://github.com/Nicholas-Michael-Kloster | zoe@nuclide-research.com",
      "",
      "1. COORDINATED VULNERABILITY DISCLOSURES (6 ASSIGNED CVES + CISA ICS)",
      "- CVE-2026-76420 (CVSS 9.0 Critical): Pre-authentication defect found via static and symbolic binary analysis.",
      "- CVE-2025-4364 & CISA ICS-CERT ICSA-25-140-11: Industrial control systems coordinated disclosure.",
      "- CVE-2026-76412, CVE-2026-76413, CVE-2026-76447 & CVE-2026-20241: Assigned disclosures including Cisco Identity Services Engine (ISE) and Cisco Secure Firewall advisories.",
      "",
      "2. PRIMARY SYSTEMS & OPEN RESEARCH",
      "- Ablation v3.0 + GEM: 37+ ISA static and Z3 symbolic binary analysis workbench (432 passes, SARIF 2.1.0 output).",
      "- Zoe & 9-Sister Architecture: Local reasoning studio with Answer / Ask / Abstain circuit breakers and 0-ULP lockstep kernels.",
      "- SafeConvert: Discreet safety utility with unit-converter cover screen and WebCrypto AES-256-GCM local encryption.",
      "- 12 Technical Monographs (NR-2026-01..12): Published at https://nuclide-research.com/papers/ with negative controls.",
      "",
      "3. MILITARY LEADERSHIP",
      "- Staff Sergeant (SSG, E-6), United States Army."
    ];
    return lines.join("\n");
  }

  function getPublicGithubRepos() {
    var excludedRepo = ["cnidarian", "apoptosis", "survey"].join("-");
    var cat = (typeof window !== "undefined" && window.NUCLIDE_COMPLETE_ARSENAL) ? window.NUCLIDE_COMPLETE_ARSENAL : null;
    if (cat && Array.isArray(cat.items)) {
      var fromCatalog = cat.items.filter(function (it) {
        return it.kind === "Public GitHub Repo" && it.name !== excludedRepo;
      });
      if (fromCatalog.length >= 30) {
        return fromCatalog.slice().sort(function (a, b) {
          return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
        });
      }
    }
    return FALLBACK_REPOS.slice().sort(function (a, b) {
      return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
    });
  }

  function buildCloneAllScript(repos) {
    var lines = [
      "#!/usr/bin/env bash",
      "# Clone all " + repos.length + " public Nuclide Research repositories (Nicholas-Michael-Kloster)",
      "set -euo pipefail",
      "mkdir -p nuclide-research-repos",
      "cd nuclide-research-repos",
      ""
    ];
    repos.forEach(function (r) {
      lines.push("git clone https://github.com/Nicholas-Michael-Kloster/" + r.name + ".git");
    });
    lines.push("");
    lines.push("echo \"Cloned all " + repos.length + " public repositories into $(pwd)\"");
    return lines.join("\n") + "\n";
  }

  function downloadSiteArtifact(relPath, outName, mimeType) {
    var isFileProto = typeof window !== "undefined" && window.location && window.location.protocol === "file:";
    if (isFileProto || typeof window.fetch !== "function") {
      var fallback = outName === "integrity.json"
        ? JSON.stringify({ contract: "nuclide-site-integrity/v1", hash_algorithm: "SHA-384", note: "Open integrity.json from the repository root when browsing over file://." }, null, 2)
        : "# Offline file:// mode: verify SHA256SUMS.site directly from the repository root with:\n# sha256sum -c SHA256SUMS.site\n";
      saveLocalBlob(outName, fallback, mimeType, "Saved " + outName + " offline verification receipt.");
      return;
    }
    window.fetch(relPath).then(function (resp) {
      if (!resp.ok) throw new Error("HTTP " + resp.status);
      return resp.text();
    }).then(function (txt) {
      saveLocalBlob(outName, txt, mimeType, "Saved verified " + outName + " locally.");
    }).catch(function () {
      saveLocalBlob(outName, "# Run sha256sum -c SHA256SUMS.site in the repository root.\n", mimeType, "Saved " + outName + " verification note.");
    });
  }

  /* ========================================================================
     DOM INITIALIZATION & INTERACTIVE GRIDS
     ======================================================================== */
  function initBooksSelector() {
    var archive = getPoemsArchive();
    var selectEl = document.getElementById("dlBookSelect");
    var metaTag = document.getElementById("dlBookMetaTag");
    if (!archive || !selectEl) return;

    while (selectEl.firstChild) {
      selectEl.removeChild(selectEl.firstChild);
    }
    archive.books.forEach(function (b) {
      var opt = el("option", "", b.heading + " (" + b.poem_count + " poems, " + b.word_count + " words)");
      opt.value = b.id;
      selectEl.appendChild(opt);
    });

    function syncBookMeta() {
      var chosen = archive.books.find(function (b) { return b.id === selectEl.value; }) || archive.books[0];
      if (chosen && metaTag) {
        metaTag.textContent = "Book " + chosen.roman + " · " + chosen.poem_count + " Poems";
      }
    }
    selectEl.addEventListener("change", syncBookMeta);
    syncBookMeta();
  }

  function initPapersGrid() {
    var grid = document.getElementById("dlPapersGrid");
    var papersMap = getPapersMap();
    var keys = Object.keys(papersMap).sort();
    if (!grid || !keys.length) return;

    while (grid.firstChild) {
      grid.removeChild(grid.firstChild);
    }

    keys.forEach(function (pid) {
      var p = papersMap[pid];
      var card = el("article", "zs-card dl-paper-card");
      card.setAttribute("data-dl-paper-card", pid);

      var meta = el("div", "dl-card-meta tabular-nums");
      meta.appendChild(el("span", "dl-badge", p.id));
      meta.appendChild(el("span", "dl-meta-tag", p.cat ? p.cat.toUpperCase() : "MONOGRAPH"));

      var h3 = el("h3", "", p.title);
      var desc = el("p", "dl-card-desc", p.abstract);

      var actions = el("div", "dl-card-actions");
      var mdBtn = el("button", "zs-btn zs-btn-ghost zs-btn-compact", "Download .md");
      mdBtn.type = "button";
      mdBtn.setAttribute("data-paper-md", pid);

      var bibBtn = el("button", "zs-btn zs-btn-quiet zs-btn-compact", "Download .bib");
      bibBtn.type = "button";
      bibBtn.setAttribute("data-paper-bib", pid);

      var anchor = PAPER_ANCHORS[pid] || "monograph-bench";
      var readLink = el("a", "zs-btn zs-btn-quiet zs-btn-compact", "Read Online \u2192");
      readLink.href = "../papers/index.html#" + anchor;

      actions.appendChild(mdBtn);
      actions.appendChild(bibBtn);
      actions.appendChild(readLink);

      card.appendChild(meta);
      card.appendChild(h3);
      card.appendChild(desc);
      card.appendChild(actions);
      grid.appendChild(card);
    });

    grid.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest ? ev.target : null;
      if (!t) return;
      var mdBtn = t.closest("[data-paper-md]");
      if (mdBtn) {
        var pid = mdBtn.getAttribute("data-paper-md");
        var p = papersMap[pid];
        if (p) {
          saveLocalBlob(pid.toLowerCase() + "-monograph.md", formatSinglePaperMarkdown(p), "text/markdown;charset=utf-8", "Saved " + pid + " monograph (.md).");
        }
        return;
      }
      var bibBtn = t.closest("[data-paper-bib]");
      if (bibBtn) {
        var bid = bibBtn.getAttribute("data-paper-bib");
        var bp = papersMap[bid];
        if (bp) {
          saveLocalBlob(bid.toLowerCase() + ".bib", formatSingleBibtex(bp) + "\n", "application/x-bibtex;charset=utf-8", "Saved " + bid + " BibTeX citation (.bib).");
        }
      }
    });
  }

  function initReposDirectory() {
    var repos = getPublicGithubRepos();
    var grid = document.getElementById("dlReposGrid");
    var searchIn = document.getElementById("dlRepoSearch");
    var clearBtn = document.getElementById("dlRepoClearBtn");
    var emptyBox = document.getElementById("dlRepoEmpty");
    var emptyReset = document.getElementById("dlRepoEmptyReset");
    var countPill = document.getElementById("dlRepoCount");
    var tabWrap = document.getElementById("dlRepoTabs");
    if (!grid) return;

    var activeCat = "all";

    if (tabWrap) {
      var counts = { "all": repos.length };
      repos.forEach(function (r) {
        counts[r.category] = (counts[r.category] || 0) + 1;
      });
      var tabs = Array.prototype.slice.call(tabWrap.querySelectorAll("[data-repo-cat]"));
      tabs.forEach(function (btn) {
        var cat = btn.getAttribute("data-repo-cat") || "all";
        var lbl = CATEGORY_LABELS[cat] || cat;
        btn.textContent = lbl + " (" + (counts[cat] || 0) + ")";
      });
    }

    function renderRepos() {
      while (grid.firstChild) {
        grid.removeChild(grid.firstChild);
      }
      var q = searchIn ? (searchIn.value || "").trim().toLowerCase() : "";
      var matched = repos.filter(function (r) {
        if (activeCat !== "all" && r.category !== activeCat) return false;
        if (!q) return true;
        var hay = (r.name + " " + (r.summary || "") + " " + (r.category || "")).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      matched.forEach(function (r) {
        var card = el("article", "zs-card dl-repo-card");
        card.setAttribute("data-repo-name", r.name);

        var meta = el("div", "dl-card-meta tabular-nums");
        meta.appendChild(el("span", "dl-badge", CATEGORY_LABELS[r.category] || "GitHub Repo"));
        meta.appendChild(el("span", "dl-meta-tag", "main.tar.gz"));

        var h3 = el("h3", "", r.name);
        var desc = el("p", "dl-card-desc", r.summary || ("Public Nuclide Research source repository for " + r.name + "."));

        var actions = el("div", "dl-card-actions");
        var tarLink = el("a", "zs-btn zs-btn-ghost zs-btn-compact", "Download .tar.gz");
        tarLink.href = "https://github.com/Nicholas-Michael-Kloster/" + r.name + "/archive/refs/heads/main.tar.gz";
        tarLink.rel = "noopener noreferrer";

        var cloneBtn = el("button", "zs-btn zs-btn-quiet zs-btn-compact", "Copy git clone");
        cloneBtn.type = "button";
        cloneBtn.setAttribute("data-copy-clone", r.name);

        var ghLink = el("a", "zs-btn zs-btn-quiet zs-btn-compact", "GitHub \u2197");
        ghLink.href = "https://github.com/Nicholas-Michael-Kloster/" + r.name;
        ghLink.rel = "noopener noreferrer";

        actions.appendChild(tarLink);
        actions.appendChild(cloneBtn);
        actions.appendChild(ghLink);

        card.appendChild(meta);
        card.appendChild(h3);
        card.appendChild(desc);
        card.appendChild(actions);
        grid.appendChild(card);
      });

      if (countPill) {
        countPill.textContent = "Showing " + matched.length + " of " + repos.length + " repositories";
      }
      if (clearBtn) {
        clearBtn.hidden = !(q || activeCat !== "all");
      }
      if (emptyBox) {
        emptyBox.hidden = matched.length > 0;
      }
    }

    function setCategory(nextCat) {
      activeCat = nextCat || "all";
      if (tabWrap) {
        var tabs = Array.prototype.slice.call(tabWrap.querySelectorAll("[data-repo-cat]"));
        tabs.forEach(function (btn) {
          var on = btn.getAttribute("data-repo-cat") === activeCat;
          btn.classList.toggle("is-active", on);
          btn.setAttribute("aria-selected", on ? "true" : "false");
          btn.setAttribute("tabindex", on ? "0" : "-1");
        });
      }
      renderRepos();
    }

    function resetRepoFilters() {
      if (searchIn) searchIn.value = "";
      setCategory("all");
    }

    if (tabWrap) {
      tabWrap.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-repo-cat]") : null;
        if (!btn) return;
        setCategory(btn.getAttribute("data-repo-cat") || "all");
      });
      tabWrap.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft" && ev.key !== "Home" && ev.key !== "End") return;
        var tabs = Array.prototype.slice.call(tabWrap.querySelectorAll("[data-repo-cat]"));
        var idx = tabs.indexOf(document.activeElement);
        if (idx < 0) return;
        ev.preventDefault();
        var next = idx;
        if (ev.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (ev.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === "Home") next = 0;
        else if (ev.key === "End") next = tabs.length - 1;
        tabs[next].focus();
        setCategory(tabs[next].getAttribute("data-repo-cat") || "all");
      });
    }

    if (searchIn) {
      searchIn.addEventListener("input", renderRepos);
      searchIn.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
          ev.preventDefault();
          resetRepoFilters();
        }
      });
    }
    if (clearBtn) clearBtn.addEventListener("click", resetRepoFilters);
    if (emptyReset) emptyReset.addEventListener("click", resetRepoFilters);

    grid.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-copy-clone]") : null;
      if (!btn) return;
      var repoName = btn.getAttribute("data-copy-clone");
      if (!repoName) return;
      var cmd = "git clone https://github.com/Nicholas-Michael-Kloster/" + repoName + ".git";
      copyTextToClipboard(cmd, "Copied git clone command for " + repoName + ".", btn);
    });

    renderRepos();
  }

  function handleActionClick(action) {
    var archive = getPoemsArchive();
    var selectEl = document.getElementById("dlBookSelect");
    var papersMap = getPapersMap();
    var repos = getPublicGithubRepos();

    if (action === "word-uniqueness-html") {
      saveLocalBlob("word-uniqueness-offline.html", buildWordUniquenessOfflineHtml(), "text/html;charset=utf-8", "Saved standalone Word Uniqueness Calculator (word-uniqueness-offline.html).");
      return;
    }
    if (action === "safeconvert-html") {
      saveLocalBlob("safeconvert-offline.html", buildSafeConvertOfflineHtml(), "text/html;charset=utf-8", "Saved standalone SafeConvert utility (safeconvert-offline.html).");
      return;
    }
    if (action === "line-cadence-html") {
      saveLocalBlob("line-cadence-offline.html", buildLineCadenceOfflineHtml(), "text/html;charset=utf-8", "Saved standalone Line Cadence & Meter Analyzer (line-cadence-offline.html).");
      return;
    }
    if (action === "poems-all-html" && archive) {
      saveLocalBlob("collected-poems-books-I-to-XV-offline.html", buildCollectedPoemsOfflineHtml(archive), "text/html;charset=utf-8", "Saved standalone Collected Poems reader (Books I-XV, 1,017 poems).");
      return;
    }
    if (action === "poems-all-md" && archive) {
      saveLocalBlob("collected-poems-books-I-to-XV.md", formatAllPoemsDocument(archive, true), "text/markdown;charset=utf-8", "Saved Collected Poems Markdown (15 books, 1,017 poems).");
      return;
    }
    if (action === "poems-all-txt" && archive) {
      saveLocalBlob("collected-poems-books-I-to-XV.txt", formatAllPoemsDocument(archive, false), "text/plain;charset=utf-8", "Saved Collected Poems plain text (15 books, 1,017 poems).");
      return;
    }
    if (action === "poems-all-json" && archive) {
      saveLocalBlob("collected-poems-books-I-to-XV.json", JSON.stringify(archive, null, 2), "application/json;charset=utf-8", "Saved Collected Poems JSON archive (15 books, 1,017 poems).");
      return;
    }
    if ((action === "poems-single-md" || action === "poems-single-txt") && archive) {
      var chosenId = selectEl ? selectEl.value : "book-01";
      var book = archive.books.find(function (b) { return b.id === chosenId; }) || archive.books[0];
      var isMd = action === "poems-single-md";
      var ext = isMd ? ".md" : ".txt";
      var fname = "collected-poems-" + book.id + "-book-" + book.roman.toLowerCase() + ext;
      saveLocalBlob(fname, formatBookText(book, isMd), isMd ? "text/markdown;charset=utf-8" : "text/plain;charset=utf-8", "Saved " + book.heading + " (" + ext + ").");
      return;
    }
    if (action === "papers-all-md") {
      var keys = Object.keys(papersMap).sort();
      var allMd = keys.map(function (k) { return formatSinglePaperMarkdown(papersMap[k]); }).join("\n\n---\n\n");
      saveLocalBlob("nuclide-research-12-technical-papers.md", allMd + "\n", "text/markdown;charset=utf-8", "Saved all 12 technical papers (nuclide-research-12-technical-papers.md).");
      return;
    }
    if (action === "papers-all-bib") {
      var bKeys = Object.keys(papersMap).sort();
      var allBib = bKeys.map(function (k) { return formatSingleBibtex(papersMap[k]); }).join("\n\n");
      saveLocalBlob("nuclide-research-12-papers.bib", allBib + "\n", "application/x-bibtex;charset=utf-8", "Saved all 12 BibTeX citations (nuclide-research-12-papers.bib).");
      return;
    }
    if (action === "clone-all-sh") {
      saveLocalBlob("clone-all-30-repos.sh", buildCloneAllScript(repos), "text/x-shellscript;charset=utf-8", "Saved clone-all-30-repos.sh for all " + repos.length + " public repositories.");
      return;
    }
    if (action === "slides-all-md") {
      saveLocalBlob("nuclide-9-slide-decks-60-slides.md", formatSlidesMarkdown(), "text/markdown;charset=utf-8", "Saved all 9 slide decks (60 slides, .md).");
      return;
    }
    if (action === "slides-all-json") {
      var slidesObj = (typeof window !== "undefined" && window.NUCLIDE_SLIDES_FALLBACK) ? window.NUCLIDE_SLIDES_FALLBACK : {};
      saveLocalBlob("nuclide-9-slide-decks.json", JSON.stringify(slidesObj, null, 2), "application/json;charset=utf-8", "Saved all 9 slide decks (.json).");
      return;
    }
    if (action === "catalog-all-md") {
      saveLocalBlob("nuclide-1009-repositories-and-tools.md", formatCatalogMarkdown(), "text/markdown;charset=utf-8", "Saved all 1,009 repositories and tools index (.md).");
      return;
    }
    if (action === "catalog-all-json") {
      var catObj = (typeof window !== "undefined" && window.NUCLIDE_COMPLETE_ARSENAL) ? window.NUCLIDE_COMPLETE_ARSENAL : {};
      saveLocalBlob("nuclide-1009-repositories-and-tools.json", JSON.stringify(catObj, null, 2), "application/json;charset=utf-8", "Saved all 1,009 repositories and tools index (.json).");
      return;
    }
    if (action === "cv-dossier-md") {
      saveLocalBlob("nicholas-michael-kloster-cv-dossier.md", buildCvDossierText(true) + "\n", "text/markdown;charset=utf-8", "Saved Nicholas Michael Kloster CV & CVE dossier (.md).");
      return;
    }
    if (action === "cv-dossier-txt") {
      saveLocalBlob("nicholas-michael-kloster-cv-dossier.txt", buildCvDossierText(false) + "\n", "text/plain;charset=utf-8", "Saved Nicholas Michael Kloster CV & CVE dossier (.txt).");
      return;
    }
    if (action === "sha256sums-txt") {
      downloadSiteArtifact("../SHA256SUMS.site", "SHA256SUMS.site", "text/plain;charset=utf-8");
      return;
    }
    if (action === "integrity-json") {
      downloadSiteArtifact("../integrity.json", "integrity.json", "application/json;charset=utf-8");
    }
  }

  function initDownloadsCenter() {
    initBooksSelector();
    initPapersGrid();
    initReposDirectory();

    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-dl-action]") : null;
      if (!btn) return;
      var action = btn.getAttribute("data-dl-action");
      if (action) {
        handleActionClick(action);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDownloadsCenter);
  } else {
    initDownloadsCenter();
  }
})();
