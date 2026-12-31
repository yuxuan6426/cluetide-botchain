<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="ClueTide BOTChain — Exact-Version Release Authorization, Safe 1.4.1 Review & Offline Verifier" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://cluetide.vercel.app/">Live Historical Case (cluetide.vercel.app)</a> · <a href="https://yuxuan6426.github.io/cluetide-botchain/?lang=en">Interactive Verifier Site</a> · <a href="docs/protocol-v2.md">Protocol v2</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Release v0.2.0" src="https://img.shields.io/badge/Release-v0.2.0-C2410C?style=flat-square" />
  <img alt="Safe 1.4.1" src="https://img.shields.io/badge/Reviewer-EOA%20%2B%20Safe%201.4.1%20(2--of--3)-1E3A5F?style=flat-square" />
  <img alt="Python 3.12 + Foundry" src="https://img.shields.io/badge/Verifier-Python%203.12%20%2B%20Foundry-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Bind partner approval to an exact version, manifest, and bytes—so anyone with the acceptance ZIP can verify delivery offline without a wallet."**
>
> **When agents prepare release artifacts, teams must independently establish which exact bytes were approved, who was authorized to execute once, and whether delivery changed by even a single byte.**

**ClueTide BOTChain (`v0.2.0`)** binds release authorization to exact artifact digests and deadlines across **EOA** and **Safe 1.4.1 (2-of-3 multisig via Protocol Kit 8.0.7 + ERC-1271)** reviewers, enforces single-consumption execution, and ships an independent offline CLI verifier (`cluetide-release verify`) reporting integrity, EOA signatures, contract signatures, chain state, and delivery separately.

> **Preserved Live Historical Mainnet Case (No Wallet Required)**:
> - **Live Web App**: [https://cluetide.vercel.app/](https://cluetide.vercel.app/)
> - **Fixed-Version v3 Case (2026-10-14 05:16:22 UTC · BOT Mainnet 677)**: [https://cluetide.vercel.app/#/task/0x0fd2d90c3d351480ce7d8de15c62285610d40fa532f31b872777fe0528901b02?version=3](https://cluetide.vercel.app/#/task/0x0fd2d90c3d351480ce7d8de15c62285610d40fa532f31b872777fe0528901b02?version=3)
> - **Original v3 Acceptance ZIP**: [evidence/complete-mainnet/acceptance-v3.zip](evidence/complete-mainnet/acceptance-v3.zip) (Contract `0xca71b77708674f5f2407c0ad4e599eaf5eb07281`, original & delivered both `960 B`)

## Why Use It? Four Concrete Benefits

- **1. Ambiguous approvals let wrong revisions ship → Exact-byte, single-consumption authorization**
  Binds version, manifest hash, artifact bytes, and deadline so the designated executor consumes the authorization exactly once.
- **2. Multi-party approvals need multisig → Local Safe 1.4.1 (2-of-3) review**
  Executes 2-of-3 Safe approvals, ERC-1271 feedback checks, and inner `ExecutionSuccess` validation locally with zero Safe Transaction Service dependency.
- **3. Wallets and RPCs block quick audits → Standalone offline 1-byte tamper CLI**
  `cluetide-release verify` exits `0` on valid evidence, `1` on a 1-byte tamper, and `2` on incomplete required checks (`--require-chain` stays offline unless `--online` is passed).
- **4. Cross-language spec drift → Foundry fuzzing + shared Python/TS vectors**
  `python scripts/demo.py` boots a complete local Anvil + Safe 1.4.1 + isolated publisher stack with shared [protocol vectors](fixtures/v2/shared-vectors.json).

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Use a local checkout of https://github.com/yuxuan6426/cluetide-botchain to verify the v3 acceptance ZIP and 1-byte tamper fixture offline.

[Reference Paths]
- Repository: https://github.com/yuxuan6426/cluetide-botchain
- Live v3 Case: https://cluetide.vercel.app/#/task/0x0fd2d90c3d351480ce7d8de15c62285610d40fa532f31b872777fe0528901b02?version=3
- Agent Rules: https://github.com/yuxuan6426/cluetide-botchain/blob/main/AGENTS.md
- Protocol & Threat Model: https://github.com/yuxuan6426/cluetide-botchain/blob/main/docs/protocol-v2.md

[Steps]
1. Read AGENTS.md preserving local edits; use included fixtures only—never connect to a public chain, use wallet credentials, or publish.
2. Run offline verification (Python 3.12 for CLI install):
   python scripts/reuse.py show integrity
   python -m pip install .
   cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip
   cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json
3. Report original/delivered sizes (960 B), receipt signature status, recorded timestamp (05:16:22 UTC), separation from live site checks, and exit 1 on the tampered ZIP.
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="ClueTide exact-version proposal, EOA/Safe approval, single-consumption release, and offline tamper check" src="docs/assets/workflow-en-light.svg" width="92%" />
  </picture>
</p>

1. **Inspect Three Revisions**: Explore revision diffs and 1-byte tamper outcomes on the [interactive verifier site](https://yuxuan6426.github.io/cluetide-botchain/?lang=en) or inspect the live historical case at [cluetide.vercel.app](https://cluetide.vercel.app/).
2. **One-Command Local Stack**: `python scripts/demo.py` starts `http://127.0.0.1:8787`, Anvil, Witness v2, and Safe 1.4.1 with zero Docker or browser wallet setup.
3. **Strict Exit Codes**: `0` verified offline, `1` invalid/tampered, `2` required check incomplete (`--require-chain`).

## 3-Minute Quickstart (Python 3.12)

```bash
git clone https://github.com/yuxuan6426/cluetide-botchain.git
cd cluetide-botchain
python -m pip install .

cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip
cluetide-release verify fixtures/v2/eoa-acceptance-v3.zip --deployment fixtures/v2/deployment.json
cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json
cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json
```

## Documentation & Ecosystem

- **[docs/protocol-v2.md](docs/protocol-v2.md)** · **[docs/recovery-v2.md](docs/recovery-v2.md)** · **[docs/deployment-v2.md](docs/deployment-v2.md)** — Threat model, durable recovery & migration checklist
- **[docs/demo-v0.2.0.md](docs/demo-v0.2.0.md)** · **[docs/provenance-v0.2.0.md](docs/provenance-v0.2.0.md)** · **[docs/release-v0.2.0/validation.md](docs/release-v0.2.0/validation.md)** — Local walkthrough, provenance & validation record
- **[agent.json](agent.json)** · **[llms.txt](llms.txt)** · **[llms-full.txt](llms-full.txt)** · **[docs/agent.en.md](docs/agent.en.md)** — Machine-readable agent indexes
- **Live App & Ecosystem**: [v0.2.0 Release](https://github.com/yuxuan6426/cluetide-botchain/releases/tag/v0.2.0) · [cluetide.vercel.app](https://cluetide.vercel.app/) · **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**

## License

ClueTide source is **[MIT licensed](LICENSE)**; Safe contracts retain LGPL-3.0 ([THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)). Original mainnet evidence and provenance manifests preserve source bytes and attribution.
