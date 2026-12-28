#!/usr/bin/env python3
"""Build public/data/slice.json: this webapp's slice of the central catalogue.

The centre (catalogue records) is the database. This slice holds only what
Court Drills cites: the full 23 points from register.json plus the central
fields held in central.json for each cited EV record. Generated, never
hand-edited. Union of every webapp slice rebuilds the centre's evidence
index; a record cited here but missing from central.json is listed under
missing_from_central, never invented.
"""
import hashlib, json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
reg = json.loads((root/"public/data/register.json").read_text())
central_path = root/"public/data/central.json"
central = json.loads(central_path.read_text()) if central_path.exists() else {"items":{},"synced_utc":None}
cited = sorted(set(re.findall(r"EV-\d{4}", json.dumps(reg))))
items = central.get("items", {})
slice_ = {
 "webapp": "courtdrills", "route": "/courtdrills/",
 "fallback_mirror": "https://unclehowell.github.io/cedwyn-courtdrills/",
 "register_version": reg["version"], "built": reg["built"],
 "central_synced_utc": central.get("synced_utc"),
 "counts": {"points": len(reg["points"]),
   "on_record": sum(p["basis"]=="record" for p in reg["points"]),
   "family_case": sum(p["basis"]!="record" for p in reg["points"]),
   "cited_evidence": len(cited),
   "central_fields_held": sum(e in items for e in cited)},
 "cited_evidence": cited,
 "missing_from_central": [e for e in cited if e not in items],
 "records": {e: items[e] for e in cited if e in items},
 "points": reg["points"], "proceedings": reg["proceedings"], "about": reg["about"],
}
canonical = json.dumps(slice_, ensure_ascii=False, sort_keys=True)
slice_["sha256"] = hashlib.sha256(canonical.encode()).hexdigest()
out = root/"public/data/slice.json"
out.write_text(json.dumps(slice_, ensure_ascii=False, indent=1)+"\n")
print(out, slice_["counts"], "missing", slice_["missing_from_central"])
