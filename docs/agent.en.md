# cluetide-botchain · Lookup and reuse

[简体中文](agent.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/cluetide-botchain/?lang=en) · [JSON](../agent.json)

The launch archive is dated 14 October 2026. Safe and personal review fixtures use local chain 31337. The workbench images come from a separate two-revision run.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.9+

```sh
python scripts/reuse.py list
python scripts/reuse.py search integrity
python scripts/reuse.py show integrity
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## integrity · Did the delivered bytes match revision 3?

Read the offline report for revision 3. Give the size of the original and delivery, the receipt signature result and observation time. Separate the historical record from the current site.

```sh
python scripts/reuse.py show integrity
```

The partner launch archive recorded three revisions on 14 October 2026. The stored delivery matches revision 3. [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L304)

Both files are 960 bytes. The receipt signature is valid. The record is from 05:16:22 UTC. The current site was not checked.

Verify at the root

```sh
cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip
```


## safe · What remains after two Safe approvals?

Use the local Safe fixture. Report the receipt, contract signature, chain authorization and current delivery separately.

```sh
python scripts/reuse.py show safe
```

Separate the receipt signer from the contract account that endorsed feedback. [`src/cluetide/review_v2.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/review_v2.py#L112)

The receipt passes. The contract signature requires_chain_state. Authorization and live delivery both read not_checked.

Verify at the root

```sh
cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json
```


## strict · When should a pipeline pause?

Compare the current verifier with and without --require-chain offline. Explain both exit codes without adding --online.

```sh
python scripts/reuse.py show strict
```

The same package can pass an integrity check and still need confirmation when authorization is required. [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L468)

The integrity check exits 0 and the chain requirement exits 2. No network access or release is authorized.

Verify at the root

```sh
cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json --require-chain
```


## changed · What if delivery has one extra byte?

Use only the supplied changed sample. Locate the exit code and first diagnostic. Explain why later checks cannot be marked as passed.

```sh
python scripts/reuse.py show changed
```

The sample delivery is one byte longer. Verification stops at the stored artifact comparison. [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L359)

Exit 1 with Delivered artifact differs. The original is 170 bytes and the delivery 171 bytes.

Verify at the root

```sh
cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json
```


## profile · Why supply a separate deployment profile?

Explain the sample profile’s scope. List the fields to establish independently for another deployment. Do not query any public endpoint.

```sh
python scripts/reuse.py show profile
```

The verifier supplies the chain, contract address, runtime digest and receipt signer separately. [`src/cluetide/deployment.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/deployment.py#L37)

The sample is for local chain 31337. Other deployments need independent trust inputs, including confirmations and policy.

Verify at the root

```sh
cluetide-release verify fixtures/v2/eoa-acceptance-v3.zip --deployment fixtures/v2/deployment.json
```


## recover · How can a publisher resume safely?

Use the recovery notes to describe the ordering and files that must stay together. Do not start a service or publish.

```sh
python scripts/reuse.py show recover
```

One grant is tied to an attempt. Recovery begins with the target and retained state. [`docs/recovery-v2.md`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/docs/recovery-v2.md#L9)

Keep chain state, configuration and the attempt marker. Reconcile the target before resuming.


## originals · How do receipts survive a repository rename?

Compare sizes and inventory entries for the eight files without editing them. Explain where historical URLs and the current project link belong.

```sh
python scripts/reuse.py show originals
```

The two-revision archive includes the exact URLs approved at the time. [`tests/test_review_gate.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/tests/test_review_gate.py#L71)

All eight match. Keep historical URLs inside evidence and use current project links in documentation.

Verify at the root

```sh
python -m pytest -q tests/test_review_gate.py
```

## Scope and maintenance

Use the included fixtures only. Do not connect to a public chain, use wallet credentials or publish anything. File comparison stays in this browser. No wallet, transactions or checks of the current live site.

Rerun both offline modes after fixture changes. Preserve original evidence and provenance files. The original site hosts the historical workbench. Publish the tour only from gh-pages.

ClueTide · MIT source. Third-party components keep their licenses.
