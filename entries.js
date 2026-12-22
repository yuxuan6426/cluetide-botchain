window.ENTRIES = [
  {
    "id": "integrity",
    "title": "回执里的第 3 版和交付件相同吗？",
    "en": "Did the delivered bytes match revision 3?",
    "path": "src/cluetide/verification.py",
    "anchor": "legacy = verify_package(payload)",
    "tags": [
      "历史",
      "回执",
      "验收",
      "history",
      "receipt",
      "artifact"
    ],
    "evidence": [
      "2026 年 10 月 14 日记录的合作发布页有三份原稿，交付件对应第 3 版。",
      "The partner launch archive recorded three revisions on 14 October 2026. The stored delivery matches revision 3."
    ],
    "request": [
      "解读第 3 版离线核验。列出原稿与交付件的字节数、回执签名和观察时间，并区分历史事实与当前站点。",
      "Read the offline report for revision 3. Give the size of the original and delivery, the receipt signature result and observation time. Separate the historical record from the current site."
    ],
    "expected": [
      "两份文件均为 960 字节，回执签名有效。记录时间为 05:16:22 UTC，未复查现站。",
      "Both files are 960 bytes. The receipt signature is valid. The record is from 05:16:22 UTC. The current site was not checked."
    ],
    "command": "cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip",
    "url": "https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L304",
    "lookup": "python scripts/reuse.py show integrity"
  },
  {
    "id": "safe",
    "title": "两人已签，离线还缺什么？",
    "en": "What remains after two Safe approvals?",
    "path": "src/cluetide/review_v2.py",
    "anchor": "return {\"status\": \"requires_chain_state\"}",
    "tags": [
      "联签",
      "签名",
      "Safe",
      "ERC-1271",
      "threshold"
    ],
    "evidence": [
      "收据签名与合约账户的反馈签名要分开核实。",
      "Separate the receipt signer from the contract account that endorsed feedback."
    ],
    "request": [
      "只用本地 Safe 样例，分别列出回执、合约签名、链上授权和当前交付物的结论。",
      "Use the local Safe fixture. Report the receipt, contract signature, chain authorization and current delivery separately."
    ],
    "expected": [
      "回执通过。合约签名为 requires_chain_state，链上授权和当前交付均为 not_checked。",
      "The receipt passes. The contract signature requires_chain_state. Authorization and live delivery both read not_checked."
    ],
    "command": "cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json",
    "url": "https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/review_v2.py#L112",
    "lookup": "python scripts/reuse.py show safe"
  },
  {
    "id": "strict",
    "title": "流水线何时应暂停？",
    "en": "When should a pipeline pause?",
    "path": "src/cluetide/verification.py",
    "anchor": "if args.require_chain and not (",
    "tags": [
      "门禁",
      "退出码",
      "CI",
      "required",
      "chain",
      "offline"
    ],
    "evidence": [
      "离线核对文件可以成功。要求核实链上授权时，同一份包会返回待核对。",
      "The same package can pass an integrity check and still need confirmation when authorization is required."
    ],
    "request": [
      "比较当前源码核验器带和不带 --require-chain 的离线结果。解释两种退出码，不添加 --online。",
      "Compare the current verifier with and without --require-chain offline. Explain both exit codes without adding --online."
    ],
    "expected": [
      "完整性检查返回 0，加上要求返回 2。网络保持关闭，不能据此执行发布。",
      "The integrity check exits 0 and the chain requirement exits 2. No network access or release is authorized."
    ],
    "command": "cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json --require-chain",
    "url": "https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L468",
    "lookup": "python scripts/reuse.py show strict"
  },
  {
    "id": "changed",
    "title": "交付件多一个字节会怎样？",
    "en": "What if delivery has one extra byte?",
    "path": "src/cluetide/verification.py",
    "anchor": "Delivered artifact differs",
    "tags": [
      "改动",
      "字节",
      "篡改",
      "tamper",
      "bytes",
      "diff"
    ],
    "evidence": [
      "样例交付件多了一个字节。核验器在比较原稿和已存交付件时停止。",
      "The sample delivery is one byte longer. Verification stops at the stored artifact comparison."
    ],
    "request": [
      "只使用已有的改动样例，定位退出码和第一处报错。解释为何不能继续认定其他检查通过。",
      "Use only the supplied changed sample. Locate the exit code and first diagnostic. Explain why later checks cannot be marked as passed."
    ],
    "expected": [
      "退出 1，报错 Delivered artifact differs。原稿 170 字节，交付件 171 字节。",
      "Exit 1 with Delivered artifact differs. The original is 170 bytes and the delivery 171 bytes."
    ],
    "command": "cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json",
    "url": "https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L359",
    "lookup": "python scripts/reuse.py show changed"
  },
  {
    "id": "profile",
    "title": "为什么还需要独立的部署配置？",
    "en": "Why supply a separate deployment profile?",
    "path": "src/cluetide/deployment.py",
    "anchor": "class Deployment:",
    "tags": [
      "部署",
      "信任",
      "配置",
      "EOA",
      "trust",
      "deployment"
    ],
    "evidence": [
      "核验人另行提供链、合约地址、运行代码摘要和回执签发者。",
      "The verifier supplies the chain, contract address, runtime digest and receipt signer separately."
    ],
    "request": [
      "说明样例配置的适用范围，列出切换到另一部署时需要独立核实的字段。不要查询任何公网端点。",
      "Explain the sample profile’s scope. List the fields to establish independently for another deployment. Do not query any public endpoint."
    ],
    "expected": [
      "样例对应本地 31337。另一部署需要独立来源，包括确认数和发布策略。",
      "The sample is for local chain 31337. Other deployments need independent trust inputs, including confirmations and policy."
    ],
    "command": "cluetide-release verify fixtures/v2/eoa-acceptance-v3.zip --deployment fixtures/v2/deployment.json",
    "url": "https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/deployment.py#L37",
    "lookup": "python scripts/reuse.py show profile"
  },
  {
    "id": "recover",
    "title": "发布中断后怎样避免重复写入？",
    "en": "How can a publisher resume safely?",
    "path": "docs/recovery-v2.md",
    "anchor": "## Publisher crash boundaries",
    "tags": [
      "中断",
      "恢复",
      "重试",
      "retry",
      "publisher",
      "crash"
    ],
    "evidence": [
      "一次授权与一次尝试对应。恢复前先看目标和已经保留的状态。",
      "One grant is tied to an attempt. Recovery begins with the target and retained state."
    ],
    "request": [
      "只读整理发布流程的恢复顺序，指出哪些文件需要一起保留。不要启动服务或重新发布。",
      "Use the recovery notes to describe the ordering and files that must stay together. Do not start a service or publish."
    ],
    "expected": [
      "保留链状态、部署配置和本次尝试的标记，先核对目标，再判断能否继续。",
      "Keep chain state, configuration and the attempt marker. Reconcile the target before resuming."
    ],
    "url": "https://github.com/yuxuan6426/cluetide-botchain/blob/main/docs/recovery-v2.md#L9",
    "lookup": "python scripts/reuse.py show recover",
    "command": "python scripts/reuse.py show recover"
  },
  {
    "id": "originals",
    "title": "迁移仓库时怎样保留旧回执？",
    "en": "How do receipts survive a repository rename?",
    "path": "tests/test_review_gate.py",
    "anchor": "def test_two_version_originals_match_the_historical_inventory",
    "tags": [
      "更名",
      "证据",
      "归档",
      "provenance",
      "archive"
    ],
    "evidence": [
      "早期双版本记录中的原始网址属于当时获批的内容。",
      "The two-revision archive includes the exact URLs approved at the time."
    ],
    "request": [
      "只读对照 8 个归档文件的大小和清单记录。说明旧网址和现在的项目入口分别应保留在哪里。",
      "Compare sizes and inventory entries for the eight files without editing them. Explain where historical URLs and the current project link belong."
    ],
    "expected": [
      "8 份记录相符。保留证据中的旧网址，在文档中指向当前项目。",
      "All eight match. Keep historical URLs inside evidence and use current project links in documentation."
    ],
    "command": "python -m pytest -q tests/test_review_gate.py",
    "url": "https://github.com/yuxuan6426/cluetide-botchain/blob/main/tests/test_review_gate.py#L71",
    "lookup": "python scripts/reuse.py show originals"
  }
];
