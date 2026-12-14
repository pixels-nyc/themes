# CHAINOFGENERATION — `pixels-nyc/themes`

**Protocol:** `CHAINOFGENERATION/1.0` · **License:** `MIT`  
**Head SHA-256:** `0bc39df0b8812a8832162ad7c47d8d6f13ba92a9df042ed4938de37a18f3162f`

## Protocol Invariants
- `aigenerated = true` for all entries (universal constant)
- **Provider-agnostic:** zero model names, vendors, or platforms recorded
- **Single variable:** `humanintheloop = true | false` (action-boundary definition)
- **Zero human identity verification:** no names, emails, keys, or personal data
- **LLMs as separate entities** from the humans steering them regardless of `humanintheloop`

## Ledger Entries

| Seq | UTC Timestamp | `aigenerated` | `humanintheloop` | Git Tree | Artifacts | Entry SHA-256 |
|---:|---|:---:|:---:|---|---:|---|
| 1 | `2026-12-14T23:46:10Z` | `true` | `true` | `687c7f82d9` | 5 | `0bc39df0b8812a88…` |

## Artifact Hashes (Latest Checkpoint)

Note: _CHAINOFGENERATION/1.0 schema alignment & Git tree anchoring for 67-theme MIT engine_

| Path | Bytes | SHA-256 |
|---|---:|---|
| `LICENSE` | 1067 | `e99b0ab9c9419238e384f435ee8258a2f52f2c19f62e30b121be6ff2a44ea44b` |
| `README.md` | 2384 | `cdf60dedd8ab062528a223f2a844c79003c2397e7093305d69e87592982f6908` |
| `theme-engine.css` | 1691 | `8e28354d97957d087d901bbabf6f569d582e79cec17df1a8aa574202f9c91186` |
| `theme-engine.js` | 4334 | `f439c884637c5b763cb58ffbc5093637d65941fa8af1a0df8211fe5522f4fe19` |
| `themes.json` | 53274 | `b094b323db022cd56f64ea8c9c7c11f804de823223b70a8c70830589a8a20be4` |

## Verify Independently

```bash
python3 cog.py verify CHAINOFGENERATION.json
```

> **Non-UPL Notice:** Published as open technical provenance and legal research under the MIT License. Not formal legal advice (NY Judiciary Law § 478).
