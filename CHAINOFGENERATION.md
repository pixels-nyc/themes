# CHAINOFGENERATION — Cryptographic Provenance Ledger

**Repository:** `pixels-nyc/themes`  
**Organization:** Pixels NYC (Public-Interest Non-Profit Mission)  
**License:** MIT (`LICENSE`)  
**Standard:** `CHAINOFGENERATION/1.0` (SHA-256 Hash Chain)  
**Machine Ledger:** [`CHAINOFGENERATION.json`](CHAINOFGENERATION.json)  
**Chain Head (`SHA-256`):** `770c7c4b2e7b6f86a61d370c50faa21777155d7b8d2669629ebea15941dcc979`  

---

## 1. Purpose & Public-Interest Precedent

This **cryptographic `CHAINOFGENERATION` ledger** hash-chains the SHA-256 digests, origin, human direction, and AI-assisted generation lineage of every artifact published in this repository.

**Pixels NYC** publishes cryptographic `CHAINOFGENERATION` ledgers across its public MIT-licensed templates to:
1. **Provide tamper-evident provenance** proving published code is clean-room, open-licensed, and free of undisclosed proprietary encumbrances.
2. **Protect the public, independent builders, and NYC industries** against predatory copyright, trade-secret, or intellectual-property claims over common patterns, templates, and AI-assisted code.
3. **Maintain transparent legal compliance** aligned with current copyright, open-source licensing, and AI-generation legal proceedings in the technology sector.

> **Note:** Pixels NYC studies and publishes open legal research and public-interest counsel frameworks across major NYC industries; nothing in this ledger constitutes formal attorney-client representation for a specific dispute.

---

## 2. Cryptographic Hash Chain (`SHA-256`)

| Entry ID | Timestamp (UTC) | Artifacts & SHA-256 Digests | Chain Link (`prev` -> `entry_hash`) | License |
| :--- | :--- | :--- | :--- | :--- |
| `COG-2026-001` | `2026-12-14T23:30:00Z` | `themes.json` (`b094b323db022cd5…`) | `000000000000…` -> `8e81ecc7c9ae…` | MIT |
| `COG-2026-002` | `2026-12-14T23:30:01Z` | `theme-engine.css` (`8e28354d97957d08…`)<br>`theme-engine.js` (`f439c884637c5b76…`) | `8e81ecc7c9ae…` -> `cadb8fd1314f…` | MIT |
| `COG-2026-003` | `2026-12-14T23:30:02Z` | `LICENSE` (`e99b0ab9c9419238…`)<br>`README.md` (`cdf60dedd8ab0625…`) | `cadb8fd1314f…` -> `770c7c4b2e7b…` | MIT |

Full uncompressed digests and canonical payloads are recorded in [`CHAINOFGENERATION.json`](CHAINOFGENERATION.json).

---

## 3. Independent Verification

Anyone can verify every file digest and the entire SHA-256 hash chain locally with zero external dependencies:

```bash
python3 - <<'PY'
import hashlib, json
from pathlib import Path

ledger = json.loads(Path("CHAINOFGENERATION.json").read_text())
prev = ledger["genesis_hash"]
for e in ledger["entries"]:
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

## 4. Clean-Room & Non-Encumbrance Attestation

- **No Private Upstream Leakage:** While Pixels NYC's internal operating system (**PiX OS**, whose FnaF and AVN licenses are non-exclusive, non-binding pre-release drafts set to reach `v0.9000` prior to initial public release) powers the organization internally, this repository contains **exclusively** clean-room, MIT-licensed public code templates.
- **Downstream Rights:** Any individual, student, studio, non-profit, or organization may copy, modify, embed, and redistribute these templates under the MIT License without fear of retroactive proprietary claims.
