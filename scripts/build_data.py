#!/usr/bin/env python3
"""
Build structured JSON datasets for the Mobile Manipulation Survey project homepage
from an exported Overleaf LaTeX/BibTeX project. An optional Feishu snapshot
supplies editorial annotations; without one, previously published notes are kept.

Outputs:
  data/papers.json  - Cited works with taxonomy, sections, metadata & BibTeX
  data/tables.json  - Datasets, benchmarks, and industry applications from the paper
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

SITE_DATA = Path(__file__).resolve().parents[1] / "data"


def clean_tex(s: str) -> str:
    if not s:
        return ""
    s = s.replace("\\allowbreak{}", "").replace("\\allowbreak", "")
    s = s.replace("\\-", "")
    s = s.replace("\\ ", " ")
    s = s.replace(r"{\~a}", "ã").replace("~", " ")
    s = re.sub(r'^\s*\\item\b\s*', '', s)
    s = s.replace(r'$\rightarrow$', '→')
    s = re.sub(r'\$\\pi_(?:1|\{1\})\$', 'π1', s)
    s = re.sub(r'\$\\tau_(?:0|\{0\})\$', 'τ0', s)
    s = s.replace('$^3$', '³').replace('$k$', 'k')
    # math replacements common in paper
    s = re.sub(r'\$\\pi_\{0\.5\}\$', 'π0.5', s)
    s = re.sub(r'\$\\pi_\{0\.7\}\$', 'π0.7', s)
    s = re.sub(r'\$\\pi_0\$', 'π0', s)
    s = re.sub(r'\$\\pi\$', 'π', s)
    s = re.sub(r'\$\\omega\$-0', 'ω-0', s)
    s = re.sub(r'\\omega-0', 'ω-0', s)
    s = re.sub(r'\$\\Psi_0\$', 'Ψ0', s)
    s = re.sub(r'\$\\lambda_0\$', 'λ0', s)
    s = re.sub(r'\$\\lambda\$', 'λ', s)
    s = re.sub(r'\$V\^3\$', 'V³', s)
    s = re.sub(r'M\$\^3\$Bench', 'M³Bench', s)
    s = re.sub(r'M\$\^2\$Diffuser', 'M²Diffuser', s)
    s = re.sub(r'M\\textsuperscript\{3\}Bench', 'M³Bench', s)
    s = re.sub(r'\$>\$', '>', s)
    s = re.sub(r'\$\\approx\$', '≈', s)
    s = re.sub(r'\\approx\s*', '≈', s)
    s = re.sub(r'\$a_t=s_t\$', 'a_t = s_t', s)
    s = re.sub(r'\$D_\{\\rm nav\}\$', 'D_nav', s)
    s = re.sub(r'\$T_\{\\rm sim\}\$', 'T_sim', s)
    s = re.sub(r'\$R_\{\\rm ep\}\$', 'R_ep', s)
    s = re.sub(r'\$\\mathrm\{SR\}_\{\\rm sub\}\$', 'SR_sub', s)
    s = re.sub(r'\$D_\{\\rm pos\}\$', 'D_pos', s)
    s = re.sub(r'\$D_\{\\rm ori\}\$', 'D_ori', s)
    s = re.sub(r'\\ding\{51\}', '✓', s)
    s = re.sub(r'\\ding\{55\}', '✗', s)
    s = re.sub(r'\\,', ' ', s)
    s = re.sub(r'\\ensuremath\{([^}]+)\}', r'\1', s)
    # Remove citations before punctuation cleanup
    s = re.sub(r'\s*\\cite[a-z]*(?:\[[^\]]*\])*\{[^}]+\}', '', s)
    # Unwrap \url, \href, and nested formatting macros iteratively
    s = re.sub(r'\\url\{([^}]+)\}', r'\1', s)
    s = re.sub(r'\\resizebox\{[^{}]*\}\{[^{}]*\}\{([^{}]*)\}', r'\1', s)
    for _ in range(4):
        s = re.sub(r'\\href\{[^{}]*\}\{([^{}]*)\}', r'\1', s)
        s = re.sub(r'\\(?:textbf|textit|emph|uline|texttt|mbox|keypoint|textsc|textrm|textsf)\{([^{}]*)\}', r'\1', s)
    s = re.sub(r'\\(?:itshape|bfseries|raggedright|centering)\b\s*', '', s)
    s = re.sub(r'\\&', '&', s)
    s = re.sub(r'\\%', '%', s)
    s = re.sub(r'\\_', '_', s)
    s = re.sub(r'--', '–', s)
    s = re.sub(r'\\"([a-zA-Z])', r'\1', s)
    s = re.sub(r"\\'([a-zA-Z])", r'\1', s)
    s = re.sub(r'\\`([a-zA-Z])', r'\1', s)
    s = re.sub(r'\\~([a-zA-Z])', r'\1', s)
    s = re.sub(r'\\\^([a-zA-Z])', r'\1', s)
    s = re.sub(r'\\c\{([a-zA-Z])\}', r'\1', s)
    for _ in range(3):
        s = re.sub(r'\{([^{}]+)\}', r'\1', s)
    s = re.sub(r'\\newline', ' · ', s)
    s = re.sub(r'\\(?:textbf|textit|emph|uline|texttt|mbox|url)\b', '', s)
    s = s.replace(r'\omega-0', 'ω-0')
    s = re.sub(r'\s+([.,;:!?])', r'\1', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s


def parse_bib(path: Path) -> dict:
    txt = path.read_text(encoding="utf-8")
    txt = re.sub(r"(?m)^[ \t]*%.*$", "", txt)
    txt = re.sub(r'\[(https?://[^\]]+)\]\(\1\)', r'\1', txt)
    entries = {}
    parts = re.split(r'\n(?=@[a-zA-Z]+\s*\{)', '\n' + txt)
    for part in parts:
        raw = part.strip()
        if not raw.startswith("@"):
            continue
        m = re.match(r'@(\w+)\s*\{\s*([^,\s]+)\s*,', raw)
        if not m:
            continue
        etype, key = m.group(1).lower(), m.group(2).strip()
        if etype in ("comment", "preamble", "string", "ieetranbstctl"):
            continue
        body = raw[m.end():].rstrip()
        if body.endswith("}"):
            body = body[:-1]
        fields = {}
        i, n = 0, len(body)
        while i < n:
            while i < n and body[i] in " \t\r\n,":
                i += 1
            if i >= n:
                break
            fm = re.match(r'([a-zA-Z0-9_-]+)\s*=\s*', body[i:])
            if not fm:
                i += 1
                continue
            fname = fm.group(1).lower()
            i += fm.end()
            if i >= n:
                break
            if body[i] == "{":
                depth = 1
                i += 1
                start = i
                while i < n and depth > 0:
                    if body[i] == "{":
                        depth += 1
                    elif body[i] == "}":
                        depth -= 1
                    i += 1
                val = body[start : i - 1]
            elif body[i] == '"':
                i += 1
                start = i
                while i < n and body[i] != '"':
                    if body[i] == "\\" and i + 1 < n:
                        i += 2
                    else:
                        i += 1
                val = body[start:i]
                i += 1
            else:
                start = i
                while i < n and body[i] not in ",\r\n}":
                    i += 1
                val = body[start:i].strip()
            fields[fname] = re.sub(r"\s+", " ", val).strip()
        entries[key] = {"type": etype, "key": key, "raw": raw, **fields}
    return entries


def extract_short_name(title: str, key: str) -> str:
    key_overrides = {
        "ichter2023saycan": "SayCan", "tang2026pear": "PEAR",
        "sec4jauhri2024actpermoma": "ActPerMoMa", "sec4wang2026mof": "MoF",
        "sec5zhang2025m3bench": "M³Bench", "m4m": "M4M",
        "sec4wang2026prism": "PRISM",
        "sec4li2026omega0": "ω-0",
        "ch3v2ref181": "CMM",
        "ch3ref13": "WB-VIMA",
    }
    if key in key_overrides:
        return key_overrides[key]
    t = clean_tex(title)
    # Canonical casing map for acronyms that BibTeX title-casing lowercased
    canonical = {
        "abot-m0.5": "ABot-M0.5", "homer": "HoMeR", "hommi": "HoMMI",
        "wholebodyvla": "WholeBodyVLA", "mobilewam": "MobileWAM",
        "mobile aloha": "Mobile ALOHA", "momanipvla": "MoManipVLA",
        "dspv2": "DSPv2", "roboduet": "RoboDuet", "umi-on-legs": "UMI-on-Legs",
        "umi on legs": "UMI-on-Legs", "ac-dit": "AC-DiT", "incom": "InCoM",
        "geohat": "GeoHAT", "mobi-π": "Mobi-π", "mobi-pi": "Mobi-π", "ok-robot": "OK-Robot",
        "introducing helix 02": "Helix 02", "introducing cosa 0.5": "COSA 0.5",
        "integration of robot and scene kinematics": "SMMP",
        "saycan": "SayCan", "palm-e": "PaLM-E", "behavior-1k": "BEHAVIOR-1K",
        "pddlstream": "PDDLStream", "ffrob": "FFRob", "arplace": "ARPlace",
        "dreamtrajectory": "DreamTrajectory", "tidybot++": "TidyBot++",
        "harmonicmm": "HarmonicMM", "m²diffuser": "M²Diffuser",
        "m³bench": "M³Bench", "moto": "MoTo", "smmp": "SMMP",
        "tampagent": "TAMPAgent", "feijoa": "FEIJOA", "hitch": "HITCH",
        "handoff": "HANDOFF", "kino": "KINO", "forpc": "ForPC", "reco": "ReCo",
        "ctrl-f": "Ctrl-F", "hiwet": "HiWET", "sonic": "SONIC",
        "falcon": "FALCON", "robocasa365": "RoboCasa365",
        "maniskill-hab": "ManiSkill-HAB", "bigym": "BiGym",
        "humanoidarena": "HumanoidArena", "humanoidbench": "HumanoidBench",
        "maniparena": "ManipArena", "mobilemanibench": "MobileManiBench",
        "ebench": "EBench", "simple": "SIMPLE", "odyssey": "ODYSSEY",
        "modesuite": "MoDeSuite", "lambda": "LAMBDA", "dexroam": "DexRoam",
        "wt-umi": "WT-UMI", "humi": "HuMI", "panovla": "PanoVLA",
        "m4diffuser": "M4Diffuser", "m3-tele": "M3-Tele", "soma": "SOMA",
        "most": "MOST", "robocasa-mem": "RoboCasa-Mem", "mof": "MoF",
        "umr": "UMR", "muse": "MuSe", "mopa": "MoPA", "wb-vima": "WB-VIMA",
        "univla": "UniVLA", "lapa": "LAPA", "fast": "FAST", "simvla": "SimVLA",
        "pixel-umi": "Pixel-UMI", "whole-body umi": "Whole-Body UMI",
        "mobilevista": "MobileVISTA", "momasplat": "MOMASPLAT",
        "xiaomi-robotics-1": "Xiaomi-Robotics-1", "agibotworld": "AgiBotWorld",
        "droid": "DROID", "ego4d": "Ego4D", "ego-exo4d": "Ego-Exo4D",
        "hoi4d": "HOI4D", "hot3d": "HOT3D", "epic-kitchens-100": "EPIC-KITCHENS-100",
        "egodex": "EgoDex", "openego": "OpenEgo", "oakink2": "OakInk2",
        "nymeria": "Nymeria", "touchscale": "TouchScale", "pantact": "PanTact",
        "telemoma": "TeleMoMa", "moma-teleop": "MoMa-Teleop", "momagen": "MoMaGen",
        "mimicgen": "MimicGen", "dynamem": "DynaMem", "axisguide": "AxisGuide",
        "vlmimic": "VLMimic", "fmimic": "FMimic", "xskill": "XSkill",
        "dexwild": "DexWild", "forcemimic": "ForceMimic", "freetacman": "FreeTacMan",
        "robomocap": "RoboMoCap", "yubi": "YUBI", "mabel": "MABEL",
        "modpack": "ModPack", "vommi": "VoMMI", "wanda": "WANDA",
        "owmm-agent": "OWMM-Agent", "bestman": "BestMan", "serf": "SERF",
        "moma-kitchen": "MoMa-Kitchen", "emmoe": "EMMOE", "real-bench": "REAL-Bench",
        "molmob0t": "MolmoB0T", "molmobot": "MolmoB0T", "satyrr": "SATYRR",
        "ucag-p": "UCAG-P", "qwen-robotmanip": "Qwen-RobotManip",
        "x-tokenizer": "X-Tokenizer", "actionpiece": "ActionPiece",
        "mobile umi": "Mobile UMI", "gr00t n1.6": "GR00T N1.6",
        "gr00t n1": "GR00T N1", "gr00t 2": "GR00T 2",
        "cosa 0.5": "COSA 0.5", "helix 02": "Helix 02", "helix 2.5": "Helix 2.5",
        "dyna-2.1": "Dyna-2.1", "light-o1": "Light-O1", "mind-0": "Mind-0",
        "act-1": "ACT-1", "act-2": "ACT-2", "neo gamma": "NEO Gamma",
        "galaxea g0.5": "Galaxea G0.5", "galbot g1": "Galbot G1",
        "genie g2": "Genie G2", "genie master": "Genie Master",
        "smash": "SMASH", "astratennis": "AstraTennis", "reflect v1.0": "Reflect v1.0",
        "flashbot arm": "FlashBot Arm", "walker s1": "Walker S1",
    }
    # If title has "ShortName: Rest..."
    if ":" in t:
        prefix = t.split(":", 1)[0].strip()
        if 2 <= len(prefix) <= 32 and len(prefix.split()) <= 4:
            return canonical.get(prefix.lower(), prefix)
    # Known nice names from key/title
    specials = [
        ("Mobile ALOHA", "Mobile ALOHA"),
        ("UMI on Legs", "UMI-on-Legs"),
        ("UMI-on-Legs", "UMI-on-Legs"),
        ("Universal Manipulation Interface", "UMI"),
        ("Diffusion Policy", "Diffusion Policy"),
        ("Helix 02", "Helix 02"),
        ("Helix 2.5", "Helix 2.5"),
        ("Gemini Robotics 2", "Gemini Robotics 2"),
        ("GR00T N1.6", "GR00T N1.6"),
        ("GR00T N1", "GR00T N1"),
        ("GR00T 2", "GR00T 2"),
        ("Deep Whole-Body Control", "Deep WBC"),
        ("Elastic Strips", "Elastic Strips"),
        ("PDDLStream", "PDDLStream"),
        ("BEHAVIOR-1K", "BEHAVIOR-1K"),
        ("HomeRobot", "HomeRobot OVMM"),
        ("ManiSkill-HAB", "ManiSkill-HAB"),
        ("OK-Robot", "OK-Robot"),
        ("SayCan", "SayCan"),
        ("PaLM-E", "PaLM-E"),
        ("FFRob", "FFRob"),
        ("ARPlace", "ARPlace"),
        ("Mobi-π", "Mobi-π"),
        ("Mobi-pi", "Mobi-π"),
        ("Sequential Mobile Manipulation Planning", "SMMP"),
        ("Integration of Robot and Scene Kinematics", "SMMP"),
        ("MoManipVLA", "MoManipVLA"),
        ("WholeBodyVLA", "WholeBodyVLA"),
        ("MobileWAM", "MobileWAM"),
        ("HarmonicMM", "HarmonicMM"),
        ("Harmonic Mobile Manipulation", "HarmonicMM"),
        ("TidyBot++", "TidyBot++"),
        ("DreamTrajectory", "DreamTrajectory"),
        ("RoboDuet", "RoboDuet"),
        ("HoMeR", "HoMeR"),
        ("HoMMI", "HoMMI"),
        ("RoboCasa365", "RoboCasa365"),
        ("ManipArena", "ManipArena"),
        ("MobileManiBench", "MobileManiBench"),
        ("HumanoidBench", "HumanoidBench"),
        ("HumanoidArena", "HumanoidArena"),
        ("BiGym", "BiGym"),
        ("Spot Arm", "Spot Arm"),
        ("Moxi", "Moxi"),
        ("Digit", "Digit"),
        ("Atlas", "Atlas"),
        ("Stretch", "Stretch"),
        ("Figure 03", "Figure 03"),
        ("Dyna-2.1", "Dyna-2.1"),
        ("COSA 0.5", "COSA 0.5"),
        ("π0.5", "π0.5"),
        ("π0", "π0"),
    ]
    for needle, label in specials:
        if needle.lower() in t.lower():
            return label
    words = t.split()
    out = " ".join(words[:5]) + ("…" if len(words) > 5 else "")
    return canonical.get(out.lower(), out)


def format_authors(raw_author: str) -> str:
    if not raw_author:
        return "Unknown"
    a = clean_tex(raw_author)
    parts = [p.strip() for p in re.split(r"\s+and\s+", a) if p.strip()]
    # Normalize "Last, First" -> "First Last"
    norm = []
    for p in parts:
        if "," in p:
            sp = [x.strip() for x in p.split(",", 1)]
            norm.append(f"{sp[1]} {sp[0]}".strip())
        else:
            norm.append(p)
    if len(norm) > 4:
        return f"{norm[0]}, {norm[1]}, {norm[2]} et al."
    res = ", ".join(norm)
    res = re.sub(r',\s*others\b', ' et al.', res, flags=re.I)
    return res


def normalize_venue(entry: dict) -> tuple[str, str]:
    """Return (display_venue, venue_category)"""
    raw = clean_tex(
        entry.get("booktitle")
        or entry.get("journal")
        or entry.get("howpublished")
        or entry.get("publisher")
        or entry.get("note")
        or ""
    )
    low = raw.lower()
    if "learning for dynamics and control" in low:
        return "L4DC", "conference"
    if "transactions on mechatronics" in low:
        return "IEEE/ASME T-Mech", "journal"
    if "transactions on industrial electronics" in low:
        return "IEEE T-IE", "journal"
    if "transactions on automatic control" in low:
        return "IEEE TAC", "journal"
    if "conference on robot learning" in low or "corl" in low or "proceedings.mlr.press" in low:
        return "CoRL", "conference"
    if "robotics: science and systems" in low or "rss" in low:
        return "RSS", "conference"
    if ("robotics and automation" in low and "letters" in low) or re.search(r"\bra-?l\b", low):
        return "IEEE RA-L", "journal"
    if "robotics and automation" in low or "icra" in low:
        return "ICRA", "conference"
    if "intelligent robots and systems" in low or "iros" in low:
        return "IROS", "conference"
    if "transactions on robotics" in low or re.search(r"\bt-?ro\b", low):
        return "IEEE T-RO", "journal"
    if "international journal of robotics research" in low or "ijrr" in low:
        return "IJRR", "journal"
    if "computer vision and pattern recognition" in low or "cvpr" in low:
        return "CVPR", "conference"
    if "international conference on computer vision" in low or "iccv" in low:
        return "ICCV", "conference"
    if "european conference on computer vision" in low or "eccv" in low:
        return "ECCV", "conference"
    if "neural information processing" in low or "neurips" in low:
        return "NeurIPS", "conference"
    if "learning representations" in low or "iclr" in low:
        return "ICLR", "conference"
    if "international conference on machine learning" in low or re.search(r"\bicml\b", low):
        return "ICML", "conference"
    if "science robotics" in low:
        return "Science Robotics", "journal"
    if "international journal of computer vision" in low or "ijcv" in low:
        return "IJCV", "journal"
    if "robotics and autonomous systems" in low:
        return "RAS", "journal"
    if "arxiv" in low or entry.get("eprint"):
        return "arXiv", "preprint"
    if entry.get("type") == "misc" or "blog" in low or "http" in low or "technical report" in low or not raw:
        # Check if industry / product page
        auth = clean_tex(entry.get("author", "")).lower()
        ind_orgs = [
            "figure", "boston dynamics", "nvidia", "physical intelligence", "google deepmind",
            "agibot", "galbot", "galaxea", "limx", "1x", "agility", "diligent", "sunday",
            "neura", "dyna", "flexion", "pudu", "mentee", "mindon", "sanctuary", "ubtech",
            "hexagon", "pickle", "brightpick", "okibo", "four growers", "light origins", "archon",
            "humanoid", "xiaomi", "shimizu"
        ]
        if any(o in auth or o in entry.get("key", "").lower() for o in ind_orgs):
            return "Industry / Report", "industry"
        if "arxiv" in entry.get("url", "").lower():
            return "arXiv", "preprint"
        if "http://" in low or "https://" in low or "github.com" in low or "github.io" in low:
            return "Project / Report", "preprint"
        return (raw[:28] if raw else "Tech Report"), "preprint"
    if "http://" in low or "https://" in low:
        return "Project / Report", "preprint"
    return (raw[:28] + ("…" if len(raw) > 28 else "")), "other"


def extract_url(entry: dict) -> str:
    url = entry.get("url", "").strip()
    if url:
        return url
    doi = entry.get("doi", "").strip()
    if doi:
        return doi if doi.startswith("http") else f"https://doi.org/{doi}"
    eprint = entry.get("eprint", "").strip()
    if eprint:
        return f"https://arxiv.org/abs/{eprint}"
    for field in ("journal", "howpublished", "note"):
        v = entry.get(field, "")
        m = re.search(r'arXiv:(\d{4}\.\d{4,5})', v, re.I)
        if m:
            return f"https://arxiv.org/abs/{m.group(1)}"
        m2 = re.search(r'(https?://[^\s}]+)', v)
        if m2:
            return m2.group(1)
    return ""


def norm_match(s: str) -> str:
    return re.sub(r'[^a-z0-9]+', '', s.lower())


def load_feishu_map(path: Path | None) -> tuple[list[dict], dict, dict]:
    if path is None:
        return [], {}, {}
    raw = json.loads(path.read_text(encoding="utf-8"))
    fields = raw["fields"]
    rows = []
    by_title = {}
    by_arxiv = {}
    for arr in raw["data"]:
        rec = dict(zip(fields, arr))
        rows.append(rec)
        t = rec.get("title") or ""
        if t:
            by_title[norm_match(t)] = rec
        link = rec.get("链接") or ""
        m = re.search(r'(\d{4}\.\d{4,5})', link)
        if m:
            by_arxiv[m.group(1)] = rec
    return rows, by_title, by_arxiv


def infer_embodiments(text: str, feishu_rec: dict | None) -> list[str]:
    embs = set()
    if feishu_rec and feishu_rec.get("本体"):
        for b in feishu_rec["本体"]:
            if "轮" in b:
                embs.add("Wheeled")
            if "人形" in b or "双足" in b:
                embs.add("Bipedal / Humanoid")
            if "四足" in b:
                embs.add("Quadruped")
            if "轮腿" in b:
                embs.add("Wheeled-Legged")
            if "双臂" in b:
                embs.add("Bimanual")
    low = text.lower()
    if any(w in low for w in ["humanoid", "biped", "g1", "figure", "helix", "digit", "atlas", "walker", "neo gamma", "redwood", "wholebodyvla", "hulk", "sonic", "falcon", "homie", "humi", "mentee", "cl-1"]):
        embs.add("Bipedal / Humanoid")
    if any(w in low for w in ["quadruped", "spot", "umi on legs", "umi-on-legs", "roboduet", "odyssey", "deep whole-body", "alma", "legged", "anymal", "go1", "go2", "b1", "b2"]):
        if "humanoid" not in low and "biped" not in low:
            embs.add("Quadruped")
    if any(w in low for w in ["wheeled", "aloha", "stretch", "fetch", "tidybot", "moxi", "rb-y1", "rby1", "r1pro", "r1-lite", "galaxea", "genie", "dyna", "4ne1", "flashbot", "homer", "hommi", "momanipvla", "ok-robot", "mopa"]):
        embs.add("Wheeled")
    if any(w in low for w in ["bimanual", "dual-arm", "dual arm", "aloha", "dexroam", "yubi", "mabel", "modpack", "mof", "bigym"]):
        embs.add("Bimanual")
    if any(w in low for w in ["ego4d", "epic-kitchen", "ego-exo", "hoi4d", "hot3d", "assembly101", "charades", "nymeria", "egodex", "human video", "egocentric", "umi", "glove", "mocap"]):
        embs.add("Human / Cross-Emb.")
    if not embs:
        embs.add("General / Multi")
    return sorted(embs)


def read_tex(root: Path, path: Path) -> str:
    """Expand active inputs so citations in subchapters and tables are included."""
    text = re.sub(r'(?<!\\)%[^\n]*', '', path.read_text(encoding="utf-8"))
    text = re.sub(r'\\begin\{comment\}.*?\\end\{comment\}', '', text, flags=re.S)

    def expand(match):
        target = (root / match[1]).with_suffix(".tex").resolve()
        if not target.is_relative_to(root.resolve()):
            raise ValueError("Input outside the exported project")
        return read_tex(root, target)

    text = re.sub(r'\\input\{([^}]+)\}', expand, text)
    return re.sub(r'\\cite\{[^}]+\}', lambda m: m[0].replace('\n', ' '), text)


DATA_COLUMNS = {
    "Human Videos": "view cameras depth gaze annotation hand videos clips hours",
    "Sensorized Demonstrations": "hands cameras sensors body contact sequences hours",
    "Robot Teleoperation": "arms cameras depth motion episodes hours",
    "Simulation Data": "tasks observations generation labels trajectories hours",
}
METRICS = ("success", "progress", "time", "distance", "cost", "collision",
           "stability", "position", "decision", "generalization", "robustness")


def cell(raw):
    raw = re.sub(r'\\fontsize\{[^}]*\}\{[^}]*\}\\selectfont\s*', '', raw)
    replacements = {
        r"$\sim$": "∼", r"$\times$": "✗", r"$\checkmark$": "✓",
        r"$^{\dagger}$": "†", r"$^{\ddagger}$": "‡", r"\benchNR": "—",
        "$^{*}$": "*", "$^{m}$": "ᵐ", "$^{f}$": "ᶠ", "$^{3}$": "³",
        "$^{a}$": "ᵃ", "$^{b}$": "ᵇ", "$^{c}$": "ᶜ", "$^{d}$": "ᵈ",
    }
    for old, new in replacements.items():
        raw = raw.replace(old, new)
    raw = re.sub(r'\\benchCat\{([^}]+)\}', r'\1ᶠ', raw)
    raw = re.sub(r'\$([<>]\s*[\d,.]+)\$', r'\1', raw)
    text = clean_tex(raw)
    return "—" if text in ("-", "–", "") else text


def cited_name(raw):
    cite = re.search(r'\\cite\{([^}]+)\}', raw)
    if not cite:
        raise ValueError(f"Missing citation in {raw}")
    return {"name": cell(raw), "citeId": cite[1].split(",")[0].strip()}


def dataset_tables(root: Path, section: str):
    rows = []
    paths = re.findall(r'\\input\{(Sections/table41[a-d]-approved\.tex)\}', section)
    if len(paths) != len(DATA_COLUMNS):
        raise ValueError("Expected four dataset tables")
    for path, (source, fields) in zip(sorted(paths), DATA_COLUMNS.items()):
        group = ""
        columns = fields.split()
        for line in read_tex(root, root / path).splitlines():
            heading = re.match(r'\\(?:mmComparisonGroup\{8\}|mmSimSection|multicolumn\{9\}\{@\{\}l\}\{\\textbf)\{([^}]+)\}', line.strip())
            if heading and not heading[1].startswith("Table"):
                group = cell(heading[1])
            if not re.search(r'&\s*\d{4}\s*&', line):
                continue
            name, year, *values = re.split(r'(?<!\\)&', line.split(r'\\')[0])
            if len(columns) != len(values):
                raise ValueError(f"Unexpected dataset columns in {line}")
            rows.append({
                "source": source, "group": group, **cited_name(name), "year": cell(year),
                "fields": dict(zip(columns, map(cell, values))),
            })
        if not rows or rows[-1]["source"] != source:
            raise ValueError(f"No rows in {path}")
    return rows


def coverage_table(text: str):
    rows = []
    table = text.split(r'\label{tab:benchmark-evaluation-coverage}', 1)[1]
    header, body = table.split(r'\midrule', 1)
    columns = re.findall(r'\\benchSub\{([^}]+)\}', header)
    if tuple(col.lower() for col in columns) != METRICS:
        raise ValueError(f"Unexpected metric columns: {columns}")
    body, totals = body.split(r'\bottomrule', 1)[0].rsplit(r'\midrule', 1)
    group = ""
    for raw in body.split(r'\\'):
        if not raw.strip():
            continue
        heading, name, year, setting, tasks, scenes, *metrics = re.split(r'(?<!\\)&', raw)
        match = re.search(r'\\benchGroup\{([^}]+)\}', heading)
        if match:
            group = match[1]
        if not group or len(metrics) != len(METRICS):
            raise ValueError(f"Unexpected benchmark row in {raw}")
        symbols = {r'\covfull': 'full', r'\covnone': 'none'}
        rows.append({
            "embodiment": group, **cited_name(name), "year": cell(year),
            "setting": cell(setting), "tasks": cell(tasks), "scenes": cell(scenes),
            "metrics": dict(zip(METRICS, (symbols[m.strip()] for m in metrics))),
        })
    expected = [int(value) for value in re.findall(r'\\textbf\{(\d+)\}', totals)]
    actual = [sum(row["metrics"][key] == "full" for row in rows) for key in METRICS]
    if expected != actual:
        raise ValueError(f"Coverage totals differ from manuscript: {actual} vs {expected}")
    return rows


def main(overleaf: Path, out_dir: Path, feishu: Path | None, previous_papers: Path):
    bib = parse_bib(overleaf / "ref_unified.bib")

    _, feishu_by_title, feishu_by_arxiv = load_feishu_map(feishu)
    previous = {}
    if previous_papers.is_file():
        previous = {p["id"]: p for p in json.loads(previous_papers.read_text(encoding="utf-8"))["papers"]}

    # Scan sections to map citations to exact survey sections, subsections, and functional layers
    sec_files = [
        ("Sec1-introduction.tex", "§1 Introduction"),
        ("Sec2-background.tex", "§2 Background"),
        ("Sec3-system.tex", "§3 Coordination"),
        ("Sec4-data.tex", "§4 Data"),
        ("Sec5-benchmark.tex", "§6 Benchmarks"),
        ("Sec6-industry.tex", "§7 Applications"),
        ("Sec7-disscusion.tex", "§8 Frontiers"),
        ("Sec8-conclusion.tex", "§9 Conclusion"),
        ("appendix.tex", "Appendix A · Datasets"),
    ]

    cite_meta = {}  # key -> {sections: set, subsections: set, layers: set}

    for fname, default_sec in sec_files:
        path = overleaf / "Sections" / fname
        lines = read_tex(overleaf, path).splitlines()
        cur_sec = default_sec
        cur_sub = ""
        for line in lines:
            ms = re.search(r'\\section\{([^}]+)\}', line)
            if ms:
                st = clean_tex(ms.group(1))
                if st == "Supplementary Dataset Catalog":
                    cur_sec = "Appendix A · Datasets"
                elif st == "Supplementary Application Catalog":
                    cur_sec = "Appendix B · Applications"
                elif "Representation" in st:
                    cur_sec = "§5 Representations"
                elif "Data" in st:
                    cur_sec = "§4 Data"
                elif "Mechanisms" in st:
                    cur_sec = "§3 Coordination"
                elif "Background" in st:
                    cur_sec = "§2 Background"
                elif "Benchmark" in st:
                    cur_sec = "§6 Benchmarks"
                elif "Application" in st:
                    cur_sec = "§7 Applications"
                elif "Disscusion" in st or "Discussion" in st:
                    cur_sec = "§8 Frontiers"
                cur_sub = ""
            mss = re.search(r'\\(?:sub)?subsection\{([^}]+)\}', line)
            if mss:
                cur_sub = clean_tex(mss.group(1))
            mp = re.search(r'\\paragraph\{([^}]+)\}', line)
            cur_para = clean_tex(mp.group(1)) if mp else ""

            cites_in_line = re.findall(r'\\cite[a-z]*(?:\[[^\]]*\])*\{([^}]+)\}', line)
            if not cites_in_line:
                continue

            for cm in cites_in_line:
                for k in cm.split(","):
                    k = k.strip()
                    if not k:
                        continue
                    info = cite_meta.setdefault(
                        k,
                        {
                            "sections": set(),
                            "subsections": set(),
                            "layers": set(),
                        },
                    )
                    info["sections"].add(cur_sec)
                    if cur_sub:
                        info["subsections"].add(cur_sub)
                    # Determine layer tags directly from Sec3 subsections and timeline
                    sub_low = (cur_sub + " " + cur_para).lower()
                    for layer in ("Planning", "Acting", "Controlling"):
                        if "coordination in " + layer.lower() in sub_low:
                            info["layers"].add(layer)

                    if cur_sec == "§5 Representations":
                        info["layers"].add("Representation")
                    elif cur_sec in ("§4 Data", "Appendix A · Datasets"):
                        info["layers"].add("Data")
                    elif cur_sec == "§6 Benchmarks":
                        info["layers"].add("Benchmark")
                    elif cur_sec in ("§7 Applications", "Appendix B · Applications"):
                        info["layers"].add("Application")

    # Retain tags for milestones discussed outside the three PAC subsections.
    timeline_layers = {
        # S2
        "arplace": "S2", "stulp2012arplace": "S2", "kaelbling2013integrated": "S2",
        "ch3ref02": "S2", "garrett2020pddlstream": "S2", "ichter2023saycan": "S2",
        "driess2023palme": "S2", "liu2024okrobot": "S2", "ch3ref06": "S2",
        "wu2025moto": "S2", "jiao2025smmp": "S2", "ch3ref07": "S2",
        "ch3ref08": "S2", "ch3v2ref186": "S2", "ch3v2ref183": "S2",
        "dyna2026dyna21": "S2", "ch3ref05": "S2", "ch3v2ref181": "S2",
        # S1
        "brock2002elastic": "S1", "yang2024harmonicmm": "S1", "fu2025mobilealoha": "S1",
        "wu2025momanipvla": "S1", "jiang2026wholebodyvla": "S1", "chen2026mopa": "S1",
        "fan2026mobilewam": "S1", "ch3ref21": "S1", "ch3ref13": "S1",
        "sec4liu2026incom": "S1", "pi2024pi0": "S1", "pi2025pi05": "S1",
        "xu2026hommi": "S1", "figure2026helix02": "S1", "ch3ref04": "S1",
        "sec4wang2026mof": "S1", "chen2026abotm05": "S1", "deepmind2026geminirobotics2": "S1",
        "su2026dspv2": "S1", "chen2025acdit": "S1", "ch3ref18": "S1",
        # S0
        "yamamoto1994coordinating": "S0", "seraji1998unified": "S0", "khatib1999mobile": "S0",
        "fu2023deepwholebody": "S0", "ma2022combining": "S0", "ch3ref28": "S0",
        "ch3ref29": "S0", "ch3ref31": "S0", "ch3ref34": "S0",
        "ha2025umionlegs": "S0", "sundaresan2026homer": "S0", "zou2026forpc": "S0",
        "ch3v2ref184": "S0", "bayle2003manipulability": "S0",
    }

    papers = []
    matched_feishu = 0

    unresolved = cite_meta.keys() - bib.keys()
    if unresolved:
        raise ValueError(f"Missing bibliography entries: {sorted(unresolved)}")
    for key, info in sorted(cite_meta.items()):
        e = bib[key]
        title = clean_tex(e.get("title", key))
        short = extract_short_name(title, key)
        # Fix BibTeX sentence-cased acronym prefix in full title (e.g., "Abot-m0.5:" -> "ABot-M0.5:")
        if ":" in title:
            t_pre, t_rest = title.split(":", 1)
            if t_pre.strip().lower() == short.lower():
                title = f"{short}:{t_rest}"
        authors = format_authors(e.get("author", ""))
        venue, venue_cat = normalize_venue(e)
        url = extract_url(e)

        # Year
        y_raw = e.get("year", "")
        ym = re.search(r'(19|20)\d{2}', y_raw)
        if not ym:
            ym = re.search(r'(19|20)\d{2}', key)
        if not ym and url:
            am = re.search(r'arxiv\.org/abs/(\d{2})\d{2}\.', url, re.I)
            if am:
                year = 2000 + int(am.group(1))
            else:
                year = None
        else:
            year = int(ym.group(0)) if ym else None

        # Match Feishu rich annotation
        frec = None
        if url:
            am = re.search(r'(\d{4}\.\d{4,5})', url)
            if am and am.group(1) in feishu_by_arxiv:
                frec = feishu_by_arxiv[am.group(1)]
        if not frec:
            ns = norm_match(short)
            nt = norm_match(title)
            if ns in feishu_by_title:
                frec = feishu_by_title[ns]
            elif nt in feishu_by_title:
                frec = feishu_by_title[nt]
            else:
                # partial match on exact short acronym (>3 chars)
                for fk, fv in feishu_by_title.items():
                    if len(fk) >= 4 and (fk == ns or (len(fk) >= 5 and fk in nt)):
                        frec = fv
                        break

        if frec:
            matched_feishu += 1
            if not url and frec.get("链接"):
                url = frec["链接"]

        layers = set(info["layers"])
        if key in timeline_layers:
            layers.add(timeline_layers[key])
        if frec and frec.get("协调System"):
            for s in frec["协调System"]:
                if s in ("S0", "S1", "S2"):
                    layers.add(s)

        # Publish bibliographic metadata and reviewed notes only. Draft sentences
        # can contain editorial remarks and markup from the working manuscript.
        snippet_en = previous.get(key, {}).get("summaryEn", "")
        if re.search(r'\\|\bS[012]\b|\bSystem [012]\b|\[.*?\]| & ', snippet_en):
            snippet_en = ""

        note_zh = ""
        paradigm_zh = ""
        methods = []
        pain_points = []
        if frec:
            note_zh = frec.get("detail") or frec.get("分类依据") or ""
            if frec.get("执行范式"):
                paradigm_zh = frec["执行范式"][0]
            if frec.get("method"):
                methods = frec["method"][:4]
            if frec.get("核心痛点"):
                pain_points = frec["核心痛点"][:2]
        elif key in previous:
            prior = previous[key]
            note_zh = prior.get("summaryZh", "")
            paradigm_zh = prior.get("paradigmZh", "")
            methods = prior.get("methods", [])
            pain_points = prior.get("painPoints", [])
            url = url or prior.get("url", "")
            if note_zh or paradigm_zh or methods or pain_points:
                matched_feishu += 1
                layers.update(set(prior.get("layers", [])) & {"S0", "S1", "S2", "Planning", "Acting", "Controlling"})

        pac = {"S2": "Planning", "S1": "Acting", "S0": "Controlling"}
        layers = {pac.get(layer, layer) for layer in layers}
        embodiments = infer_embodiments(
            f"{title} {short} {snippet_en} {note_zh}", frec
        )
        if not frec and key in previous and (note_zh or paradigm_zh or methods or pain_points):
            embodiments = previous[key].get("embodiments", embodiments)

        papers.append(
            {
                "id": key,
                "short": short,
                "title": title,
                "authors": authors,
                "year": year,
                "venue": venue,
                "venueType": venue_cat,
                "url": url,
                "layers": sorted(layers),
                "sections": sorted(info["sections"]),
                "subsections": sorted(info["subsections"])[:4],
                "embodiments": embodiments,
                "methods": methods,
                "painPoints": pain_points,
                "paradigmZh": paradigm_zh,
                "summaryEn": snippet_en,
                "summaryZh": note_zh,
                "bibtex": e["raw"],
            }
        )

    # Sort default: year desc (None last), short asc
    papers.sort(key=lambda p: (-(p["year"] or 0), p["short"].lower()))

    # Compute stats
    year_counts = {}
    layer_counts = {}
    sec_counts = {}
    for p in papers:
        yk = str(p["year"]) if p["year"] else "N/A"
        year_counts[yk] = year_counts.get(yk, 0) + 1
        for l in p["layers"]:
            layer_counts[l] = layer_counts.get(l, 0) + 1
        for s in p["sections"]:
            sec_counts[s] = sec_counts.get(s, 0) + 1

    out_papers = {
        "meta": {
            "total": len(papers),
            "feishuEnriched": matched_feishu,
            "yearCounts": dict(sorted(year_counts.items())),
            "layerCounts": layer_counts,
            "sectionCounts": sec_counts,
        },
        "papers": papers,
    }
    # ================================================================
    # Table 1 covers benchmarks. Appendices A and B catalog datasets and applications.
    # ================================================================
    appendix = (overleaf / "Sections" / "appendix.tex").read_text(encoding="utf-8")
    appendix = re.sub(r'(?<!\\)%[^\n]*', '', appendix)
    datasets = dataset_tables(overleaf, appendix)
    benchmarks = coverage_table(read_tex(overleaf, overleaf / "Sections" / "Sec5-benchmark.tex"))

    # Skip longtable's first and repeated page headers in Appendix B.
    m_ind = re.search(r'\\label\{tab:industry_demos\}.*?\\endhead(.*?)\\end\{longtable\}', appendix, re.S)
    industry = []
    if m_ind:
        body = m_ind.group(1)
        cur_sector = ""
        cur_app = ""
        for raw_row in body.split(r'\\'):
            row = re.sub(r'\\(?:pagebreak|midrule|cmidrule\([^)]*\)\{[^}]+\})\s*', '', raw_row).strip()
            heading = re.search(r'\\textbf\{\\textit\{([^}]+)\}\}', row)
            if heading:
                cur_sector = clean_tex(heading.group(1))
                continue
            cols = [c.strip() for c in re.split(r'(?<!\\)&', row)]
            if len(cols) != 5:
                continue
            if cols[0]:
                application = re.sub(r'^\\multirow\{[^}]+\}\{[^}]+\}', '', cols[0])
                cur_app = clean_tex(application)
            cite_m = re.search(r'\\cite\{([^}]+)\}', cols[1])
            industry.append({
                "sector": cur_sector,
                "application": cur_app,
                "system": clean_tex(cols[1]),
                "citeId": cite_m.group(1).split(",")[0].strip() if cite_m else "",
                "embodiment": clean_tex(cols[2]),
                "task": clean_tex(cols[3]),
                "evidence": clean_tex(cols[4]),
            })

    out_tables = {
        "datasets": datasets,
        "benchmarks": benchmarks,
        "industry": industry,
    }
    missing = {row["citeId"] for rows in out_tables.values() for row in rows} - {p["id"] for p in papers}
    if missing:
        raise ValueError(f"Unresolved table citations: {sorted(missing)}")
    if not papers or any(not rows for rows in out_tables.values()):
        counts = {name: len(rows) for name, rows in out_tables.items()}
        raise ValueError(f"Incomplete Overleaf data: {len(papers)} papers, {counts}")
    out_dir.mkdir(parents=True, exist_ok=True)
    for name, payload in (("papers", out_papers), ("tables", out_tables)):
        (out_dir / f"{name}.json").write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
    print(f"Wrote {len(papers)} papers (Feishu-enriched: {matched_feishu})")
    print(f"Wrote tables.json: {len(datasets)} dataset records, {len(benchmarks)} benchmarks, {len(industry)} application records")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("overleaf", type=Path, help="Directory containing the extracted Overleaf source")
    parser.add_argument("--output", type=Path, default=SITE_DATA)
    parser.add_argument("--feishu", type=Path)
    parser.add_argument("--previous-papers", type=Path, default=SITE_DATA / "papers.json")
    args = parser.parse_args()
    main(args.overleaf, args.output, args.feishu, args.previous_papers)
