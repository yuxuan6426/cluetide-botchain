<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="ClueTide BOTChain — 精确版本发布授权、Safe 多签评审与独立离线验真工具链" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://cluetide.vercel.app/">线上实证应用 (cluetide.vercel.app)</a> · <a href="https://yuxuan6426.github.io/cluetide-botchain/">在线验证产品页</a> · <a href="docs/quickstart-zh.md">中文快速入门</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <img alt="Release v0.2.0" src="https://img.shields.io/badge/Release-v0.2.0-C2410C?style=flat-square" />
  <img alt="Safe 1.4.1" src="https://img.shields.io/badge/Reviewer-EOA%20%2B%20Safe%201.4.1%20(2--of--3)-1E3A5F?style=flat-square" />
  <img alt="Python 3.12 + Foundry" src="https://img.shields.io/badge/Verifier-Python%203.12%20%2B%20Foundry-0F172A?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「把合作伙伴的审批锁死到确切字节、清单哈希与截止期——任何人拿到验收包都能在无钱包离线状态下独立验真。」**
>
> **Agent 替团队准备发布产物时，最难证明的三件事是：审过的究竟是哪几个字节、谁有权执行一次性发布、以及最终落地目标是否被篡改过哪怕 1 个字节。**

**ClueTide BOTChain（`v0.2.0`）** 将审批决策绑定到确切版本、清单哈希、制品与截止期，支持 **EOA** 与真实 **Safe 1.4.1（3 签 2 多签，Protocol Kit 8.0.7 + ERC-1271）** 评审，由指定执行者一次性消费授权并签发观测回执；独立验真器 `cluetide-release verify` 分别报告文件完整性、EOA 签名、合约签名、链上授权与当前交付状态。

> **保留历史主网三版本实证直链（无需钱包直接查阅）**：
> - **在线实证站点**：[https://cluetide.vercel.app/](https://cluetide.vercel.app/)
> - **固定 v3 版本实证任务直链（2026-10-14 05:16:22 UTC · BOT Mainnet 677）**：[https://cluetide.vercel.app/#/task/0x0fd2d90c3d351480ce7d8de15c62285610d40fa532f31b872777fe0528901b02?version=3](https://cluetide.vercel.app/#/task/0x0fd2d90c3d351480ce7d8de15c62285610d40fa532f31b872777fe0528901b02?version=3)
> - **原始 v3 验收包**：[evidence/complete-mainnet/acceptance-v3.zip](evidence/complete-mainnet/acceptance-v3.zip)（合约 `0xca71b77708674f5f2407c0ad4e599eaf5eb07281`，原件与交付均为 `960 B`）

## 为什么要用它？你能直接获得的 4 个好处

- **1. 审的是 v2、发的却是 v3，事后扯皮无据 → 审批锁死精确字节与一次性消费**
  版本、清单、制品哈希与截止期链上绑定，执行者仅能消费一次授权，杜绝版本调包与重放发布。
- **2. 团队审批需要多人共签 → 原生支持 Safe 1.4.1（2-of-3）评审**
  本地即可完成两签执行、ERC-1271 修订意见验签与 `ExecutionSuccess` 内层成功核验，无需依赖外部 Safe Transaction Service。
- **3. 验真门槛高、要求装钱包连公链 → 独立 CLI 离线一字节防篡改**
  `cluetide-release verify` 零钱包离线核验（`exit 0` 通过、`exit 1` 一字节篡改即拒、`exit 2` 必检项缺失），`--require-chain` 专为 CI 门禁提供且不隐式联网。
- **4. 协议与合约难跨语言对齐 → Foundry 模糊测试 + Python/TS 共享向量**
  内置 `python scripts/demo.py` 一键本地闭环（Anvil + Witness v2 + 官方 Safe + 隔离发布器），Python 与 TypeScript 共享 [protocol vectors](fixtures/v2/shared-vectors.json)。

## AI-Native 一键接入（复制给任意 Coding Agent）

```text
请使用 https://github.com/yuxuan6426/cluetide-botchain 的本地副本完成离线 v3 验收包复核与 1 字节防篡改验证。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/cluetide-botchain
- 线上历史实证：https://cluetide.vercel.app/#/task/0x0fd2d90c3d351480ce7d8de15c62285610d40fa532f31b872777fe0528901b02?version=3
- 代理约定：https://github.com/yuxuan6426/cluetide-botchain/blob/main/AGENTS.md
- 协议与威胁模型：https://github.com/yuxuan6426/cluetide-botchain/blob/main/docs/protocol-v2.md

【执行步骤】
1. 克隆仓库并阅读 AGENTS.md（保留已有改动；严禁连接公链、使用真实钱包凭据或发起对外发布）。
2. 运行离线复核（Python 3.9+ 可查摘要，Python 3.12 安装后可执行独立验真器）：
   python scripts/reuse.py show integrity
   python -m pip install .
   cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip
   cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json
3. 核对 v3 原件与交付字节（均 960 B）、回执签名与观测时间（05:16:22 UTC），区分历史记录与当前站点状态，并确认 1 字节篡改样例返回 exit 1。
```

## 它是怎么运转的？（提案、多签授权、单次发布与离线验真闭环）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="ClueTide 从制品清单提交、EOA/Safe 多签审批、一次性执行发布到离线一字节防篡改验证闭环" src="docs/assets/workflow-zh-light.svg" width="92%" />
  </picture>
</p>

1. **三版本对照与 1 字节检验**：可在 [在线验证产品页](https://yuxuan6426.github.io/cluetide-botchain/) 对照三版本演化与 1 字节偏差，或在 [cluetide.vercel.app](https://cluetide.vercel.app/) 查看历史实证应用。
2. **本地完整演示**：`python scripts/demo.py` 启动 `http://127.0.0.1:8787`、Anvil、Witness v2 与官方 Safe 1.4.1，免 Docker、免浏览器钱包走通 EOA 与 Safe 完整角色流转（状态与日志留在 `.local-demo/`）。
3. **严格分层退出码**：离线成功返回 `0`、无效或被篡改返回 `1`、要求链上态（`--require-chain`）但未检完返回 `2`；仅显式传 `--online` 才发 RPC。

## 3 分钟亲自上手（Python 3.12）

```bash
git clone https://github.com/yuxuan6426/cluetide-botchain.git
cd cluetide-botchain
python -m pip install .

# 离线核验历史主网 v3 验收包、本地 v2 EOA/Safe 样例与 1 字节篡改样例（预期 exit 1）
cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip
cluetide-release verify fixtures/v2/eoa-acceptance-v3.zip --deployment fixtures/v2/deployment.json
cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json
cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json

# 一键启动本地 Anvil + Safe 1.4.1 交互演示（http://127.0.0.1:8787）
python scripts/demo.py
```

## 文档导航

- **[docs/quickstart-zh.md](docs/quickstart-zh.md)** · **[docs/demo-v0.2.0.md](docs/demo-v0.2.0.md)** · **[docs/interview-zh.md](docs/interview-zh.md)** — 中文快速入门、本地实演与技术答辩参考
- **[docs/protocol-v2.md](docs/protocol-v2.md)** · **[docs/recovery-v2.md](docs/recovery-v2.md)** · **[docs/deployment-v2.md](docs/deployment-v2.md)** — v2 协议威胁模型、持久恢复与迁移清单
- **[docs/provenance-v0.2.0.md](docs/provenance-v0.2.0.md)** · **[docs/release-v0.2.0/validation.md](docs/release-v0.2.0/validation.md)** — 历史溯源与 v0.2.0 工程验收记录
- **[agent.json](agent.json)** · **[llms.txt](llms.txt)** · **[llms-full.txt](llms-full.txt)** · **[docs/agent.en.md](docs/agent.en.md)** — Coding Agent 机器索引
- **发行版与生态**：[v0.2.0 Release](https://github.com/yuxuan6426/cluetide-botchain/releases/tag/v0.2.0) · [cluetide.vercel.app](https://cluetide.vercel.app/) · **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**

## 开源协议

ClueTide 源码采用 **[MIT License](LICENSE)**；Safe 合约保留 LGPL-3.0，第三方声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。历史主网证据与溯源清单保留原始字节与署名。
