[English](README.md) · [产品与用法](https://yuxuan6426.github.io/cluetide-botchain/) · [检索与复用](docs/agent.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="交付复核 · V3   960 B   MATCH">
</picture>

# ClueTide · 核对你批准的那一版

智能体改了文案，合作方批了稿。ClueTide 把每次审批绑定到一份具体文件，交付后，任何拿到验收包的人都能复查收到的是哪一版。

## 用一份发布包复核交付

打开[三次改稿的对照页](https://yuxuan6426.github.io/cluetide-botchain/#editions)看清发生了什么。团队第一次确认标题后，又改了文案、补了验收条件。收据对应第 3 版。也可以在[原有案例站](https://cluetide.vercel.app/)打开历史记录。两个入口都能在没有钱包的情况下阅读。

在仓库根目录用 Python 3.12 安装当前源码，安装依赖后即可断网核验。

```sh
python -m pip install .
cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip
cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json
cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json --require-chain
```

前两条核验返回 0。最后一条要求确认链上授权，离线会返回 2。当前源码支持这个选项，旧版安装包不含此功能。若要看失败的反例，打开[多一个字节的交付件](https://yuxuan6426.github.io/cluetide-botchain/?case=changed#review)。

## 在本机演练一次双人审核

运行 `python scripts/demo.py`。首次启动会下载依赖和工具，创建本地演示环境。打开终端给出的回环地址，选择 Safe 任务。用一位审核人签名后观察确认按钮，再换第二位签名。随后以执行人身份发布到本地演示目录，导出验收包，再以复核者身份检查回执。只使用演示账户。

[中文操作说明](docs/quickstart-zh.md) · [演示恢复](docs/recovery-v2.md) · [协议及信任边界](docs/protocol-v2.md) · [历史原件来源](docs/provenance-v0.2.0.md)

## 交给 AI 助手

> 使用 https://github.com/yuxuan6426/cluetide-botchain 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 `python scripts/reuse.py show integrity`。解读第 3 版离线核验。列出原稿与交付件的字节数、回执签名和观察时间，并区分历史事实与当前站点。附上命令、源文件和行号，标明未核实项。仅读取随仓样例。不连接公网链，不使用钱包、私钥或真实发布目标。

前两条命令用 Python 3.9+ 即可离线检索。最后一条核验命令需要按上文用 Python 3.12 安装本项目。

```sh
python scripts/reuse.py list
python scripts/reuse.py show integrity
cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip
```

两份文件均为 960 字节，回执签名有效。记录时间为 05:16:22 UTC，未复查现站。 [查看源文件](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L304)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [任务与验证](docs/agent.md)

## 从哪里开始

### 回执里的第 3 版和交付件相同吗？

2026 年 10 月 14 日记录的合作发布页有三份原稿，交付件对应第 3 版。 [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L304)

### 两人已签，离线还缺什么？

收据签名与合约账户的反馈签名要分开核实。 [`src/cluetide/review_v2.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/review_v2.py#L112)

### 流水线何时应暂停？

离线核对文件可以成功。要求核实链上授权时，同一份包会返回待核对。 [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L468)

### 交付件多一个字节会怎样？

样例交付件多了一个字节。核验器在比较原稿和已存交付件时停止。 [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L359)

### 为什么还需要独立的部署配置？

核验人另行提供链、合约地址、运行代码摘要和回执签发者。 [`src/cluetide/deployment.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/deployment.py#L37)

### 发布中断后怎样避免重复写入？

一次授权与一次尝试对应。恢复前先看目标和已经保留的状态。 [`docs/recovery-v2.md`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/docs/recovery-v2.md#L9)

### 迁移仓库时怎样保留旧回执？

早期双版本记录中的原始网址属于当时获批的内容。 [`tests/test_review_gate.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/tests/test_review_gate.py#L71)

合作发布页是 2026 年 10 月 14 日的历史记录。联签与个人审核样例来自本地链 31337。工作台截图是另一次双版本演练。

文件比对只在当前浏览器完成。页面不连接钱包、不发交易，也不确认当前在线内容。

ClueTide · 源码采用 MIT 许可。第三方组件各自保留原许可。
