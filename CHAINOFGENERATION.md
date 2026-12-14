# CHAINOFGENERATION — Cryptographic Provenance Ledger

**Repository:** `pixels-nyc/themes`  
**Organization:** Pixels NYC (Public-Interest Non-Profit Mission)  
**License:** MIT (`LICENSE`)  
**Standard:** `CHAINOFGENERATION/1.0` (SHA-256 Hash Chain)  
**Machine Ledger:** [`CHAINOFGENERATION.json`](CHAINOFGENERATION.json)  
**Chain Head (`SHA-256`):** `7e5404db09ce63f086480b166cd54726fedd08032b585745af903ed05edf0e76`  

---

## 1. Ledger Protocol & Invariants

The **Pixels NYC `CHAINOFGENERATION` cryptographic ledger** is intentionally minimal, privacy-preserving, and completely **provider-agnostic**:

- **`aigenerated=true` (Universal Constant):** Every entry in the ledger takes `aigenerated=true` across all artifacts.
- **Provider-Agnostic:** No model vendor, provider name, model ID, or API platform is recorded or required.
- **Single Tracked Variable (`humanintheloop`):** The ledger accounts for **one variable only** — `humanintheloop=true` or `humanintheloop=false`.
- **Zero Human Identity Verification:** The ledger does **not** record, hash, store, or require humans to verify their identity.
- **LLMs as Separate Entities:** Regardless of whether `humanintheloop` is `true` or `false`, this ledger treats LLMs as their own entities separate from the humans steering them.

---

## 2. Cryptographic Hash Chain (`SHA-256`)

| Entry ID | `aigenerated` | `humanintheloop` | Artifacts & SHA-256 Digests | Chain Link (`prev` -> `entry_hash`) |
| :--- | :--- | :--- | :--- | :--- |
| `COG-2026-001` | `true` | `true` | `themes.json` (`b094b323db022cd5…`) | `000000000000…` -> `f91bc326d8a2…` |
| `COG-2026-002` | `true` | `true` | `theme-engine.css` (`8e28354d97957d08…`)<br>`theme-engine.js` (`f439c884637c5b76…`) | `f91bc326d8a2…` -> `86d7a4af2b04…` |
| `COG-2026-003` | `true` | `true` | `LICENSE` (`e99b0ab9c9419238…`)<br>`README.md` (`cdf60dedd8ab0625…`) | `86d7a4af2b04…` -> `7e5404db09ce…` |

Full uncompressed digests and canonical payloads are recorded in [`CHAINOFGENERATION.json`](CHAINOFGENERATION.json).

---

## 3. Independent Verification

Verify every file digest, protocol invariant, and the full SHA-256 hash chain with zero external dependencies:

```bash
python3 - <<'PY'
import hashlib, json
from pathlib import Path

ledger = json.loads(Path("CHAINOFGENERATION.json").read_text())
inv = ledger["invariants"]
assert inv["aigenerated"] is True
assert inv["provider_agnostic"] is True
assert inv["tracked_variable"] == "humanintheloop"
assert inv["human_identity_recorded"] is False
assert inv["llm_as_separate_entity"] is True

prev = ledger["genesis_hash"]
for e in ledger["entries"]:
    assert e["aigenerated"] is True, f"aigenerated must be true at {e['id']}"
    assert isinstance(e["humanintheloop"], bool), f"humanintheloop must be bool at {e['id']}"
    assert e["prev_hash"] == prev, f"Broken chain at {e['id']}"
    for a in e["artifacts"]:
        got = hashlib.sha256(Path(a["path"]).read_bytes()).hexdigest()
        assert got == a["sha256"], f"Digest mismatch for {a['path']}"
    body = {k: v for k, v in e.items() if k != "entry_hash"}
    eh = hashlib.sha256(json.dumps(body, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
    assert eh == e["entry_hash"], f"Entry hash mismatch at {e['id']}"
    prev = eh
assert prev == ledger["chain_head"], "Chain head mismatch"
print("VERIFIED CHAINOFGENERATION HEAD:", prev)
PY
```

---

## 4. Public-Interest Precedent & Clean-Room Boundary

- **Defending the Public:** Published under the **MIT License** to protect independent builders and NYC industries against predatory copyright and property claims while staying aligned with current legal proceedings in tech.
- **Internal Engine Boundary:** Pixels NYC's internal operating system (**PiX OS**, whose FnaF and AVN licenses are non-exclusive, non-binding pre-release drafts set to reach `v0.9000` prior to initial public release) is separate from this MIT template repository.
