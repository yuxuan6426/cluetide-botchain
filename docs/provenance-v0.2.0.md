# Source and evidence provenance

The maintained public repository is [yuxuan6426/cluetide-botchain](https://github.com/yuxuan6426/cluetide-botchain). The implementation baseline for this release is `61fad4a4d21c2721957ddbc7d6d4a2a4f24030cc`.

Historical deployed source was identified as revision `1655aa887fadf30bbdf8a0ce9dfbe02c2b0a1609` in the predecessor repository. Its file-level mapping is retained in `provenance/deployed-source-manifest-1655aa8.json`; `source-manifest.json` retains the original consolidation record. These are historical provenance records, not assertions that current v0.2.0 files have those hashes.

`evidence/complete-mainnet/acceptance-v3.zip`, historical source manifests and the v1 contract artifact retain their original bytes. The frontend’s flagship task and receipt are copied directly from that ZIP, and `frontend/public/evidence/acceptance-v3.zip` is a byte-identical download copy. The package records observation time `2026-10-14T05:16:22.697Z`; an offline check does not refresh that observation.

New v2 examples in `fixtures/v2` were created on local Anvil chain 31337 with public test accounts. Their addresses and block observations describe that local run. Replaying `scripts/demo_scenario.py` creates a new local case and deployment profile; transaction hashes and timestamps naturally differ.

## Reading the older two-version record

An account rename had rewritten the embedded source URLs in the task and the two manifests under [public-wallet-20261012](../data/demo/public-wallet-20261012/). The current checkout restores those exact three files from the [published source archive](https://github.com/yuxuan6426/cluetide-botchain/releases/download/v0.2.0/cluetide-botchain-v0.2.0-source.zip) (SHA-256 f53b18c84bb999b4b269ffdd8c365d0461dfce211aaf3b6a54d41def5fd0bbee). The historical URL is part of the approved bytes. Treat it as data, even if the source host redirects. The active repository is [cluetide-botchain](https://github.com/yuxuan6426/cluetide-botchain).

All eight archived files match the original inventory. The three restored files also match both source manifests. The [regression test](../tests/test_review_gate.py) checks that inventory offline. This two-version record is separate from the three-version case and the Anvil examples.

## Reading archived links

The [deployed README](../provenance/deployed-README-1655aa8.md) was written at the repository root. Its original bytes are retained in the provenance directory. Use these current paths for the seven repository links in that snapshot.

- [Getting started and recovery](../docs/first-use-and-recovery.md)
- [Vercel deployment](../docs/vercel-deployment.md)
- [Collaboration](../docs/collaboration-guide.md)
- [Recorded walkthrough](../docs/collaboration-recording.md)
- [Wallet acceptance](../docs/public-wallet-acceptance.md)
- [Development container](../.devcontainer/README.md)
- [License](../LICENSE)
