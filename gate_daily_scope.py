"""Keep automated retrieval candidates out of public lists until scope is reviewed.
Directly curated and independently verified publications are preserved.
"""
import json
import subprocess
from pathlib import Path

def key(row):
    return str(row.get("doi", "")).strip().lower().removeprefix("https://doi.org/")

def read(path, default):
    return json.loads(Path(path).read_text(encoding="utf-8")) if Path(path).exists() else default

def write(path, data):
    Path(path).write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":"))+"\n", encoding="utf-8")

def gate(before, after, review, pending):
    old={key(r):r for r in before}
    approved={d.lower() for d,v in review.items() if v.get("status")=="keep"}
    rejected={d.lower() for d,v in review.items() if v.get("status") in ("exclude","hold")}
    queue={key(r):r for r in pending if key(r) and key(r) not in rejected and key(r) not in old}
    live=dict(old)
    for row in after:
        d=key(row)
        if not d: continue
        if d in old or d in approved:
            live[d]=row
            queue.pop(d,None)
        elif d not in rejected:
            queue[d]=row
    return list(live.values()),list(queue.values())

if __name__=="__main__":
    before=json.loads(subprocess.check_output(["git","show","HEAD:updates.json"], text=True))
    after=read("updates.json",[])
    review=read("scope-review.json",{}).get("records",{})
    pending=read("pending-scope-review.json",[])
    live,queue=gate(before,after,review,pending)
    write("updates.json",live)
    write("pending-scope-review.json",queue)
    print(f"Preserved {len(live)} published update records; queued {len(queue)} candidates for DOI-level scope review.")
