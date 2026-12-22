# cluetide-botchain · 检索与复用

[English](agent.en.md) · [README](../README.zh-CN.md) · [Pages](https://yuxuan6426.github.io/cluetide-botchain/) · [JSON](../agent.json)

合作发布页是 2026 年 10 月 14 日的历史记录。联签与个人审核样例来自本地链 31337。工作台截图是另一次双版本演练。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.9+

```sh
python scripts/reuse.py list
python scripts/reuse.py search integrity
python scripts/reuse.py show integrity
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## integrity · 回执里的第 3 版和交付件相同吗？

解读第 3 版离线核验。列出原稿与交付件的字节数、回执签名和观察时间，并区分历史事实与当前站点。

```sh
python scripts/reuse.py show integrity
```

2026 年 10 月 14 日记录的合作发布页有三份原稿，交付件对应第 3 版。 [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L304)

两份文件均为 960 字节，回执签名有效。记录时间为 05:16:22 UTC，未复查现站。

在根目录复核

```sh
cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip
```


## safe · 两人已签，离线还缺什么？

只用本地 Safe 样例，分别列出回执、合约签名、链上授权和当前交付物的结论。

```sh
python scripts/reuse.py show safe
```

收据签名与合约账户的反馈签名要分开核实。 [`src/cluetide/review_v2.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/review_v2.py#L112)

回执通过。合约签名为 requires_chain_state，链上授权和当前交付均为 not_checked。

在根目录复核

```sh
cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json
```


## strict · 流水线何时应暂停？

比较当前源码核验器带和不带 --require-chain 的离线结果。解释两种退出码，不添加 --online。

```sh
python scripts/reuse.py show strict
```

离线核对文件可以成功。要求核实链上授权时，同一份包会返回待核对。 [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L468)

完整性检查返回 0，加上要求返回 2。网络保持关闭，不能据此执行发布。

在根目录复核

```sh
cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json --require-chain
```


## changed · 交付件多一个字节会怎样？

只使用已有的改动样例，定位退出码和第一处报错。解释为何不能继续认定其他检查通过。

```sh
python scripts/reuse.py show changed
```

样例交付件多了一个字节。核验器在比较原稿和已存交付件时停止。 [`src/cluetide/verification.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/verification.py#L359)

退出 1，报错 Delivered artifact differs。原稿 170 字节，交付件 171 字节。

在根目录复核

```sh
cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json
```


## profile · 为什么还需要独立的部署配置？

说明样例配置的适用范围，列出切换到另一部署时需要独立核实的字段。不要查询任何公网端点。

```sh
python scripts/reuse.py show profile
```

核验人另行提供链、合约地址、运行代码摘要和回执签发者。 [`src/cluetide/deployment.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/src/cluetide/deployment.py#L37)

样例对应本地 31337。另一部署需要独立来源，包括确认数和发布策略。

在根目录复核

```sh
cluetide-release verify fixtures/v2/eoa-acceptance-v3.zip --deployment fixtures/v2/deployment.json
```


## recover · 发布中断后怎样避免重复写入？

只读整理发布流程的恢复顺序，指出哪些文件需要一起保留。不要启动服务或重新发布。

```sh
python scripts/reuse.py show recover
```

一次授权与一次尝试对应。恢复前先看目标和已经保留的状态。 [`docs/recovery-v2.md`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/docs/recovery-v2.md#L9)

保留链状态、部署配置和本次尝试的标记，先核对目标，再判断能否继续。


## originals · 迁移仓库时怎样保留旧回执？

只读对照 8 个归档文件的大小和清单记录。说明旧网址和现在的项目入口分别应保留在哪里。

```sh
python scripts/reuse.py show originals
```

早期双版本记录中的原始网址属于当时获批的内容。 [`tests/test_review_gate.py`](https://github.com/yuxuan6426/cluetide-botchain/blob/main/tests/test_review_gate.py#L71)

8 份记录相符。保留证据中的旧网址，在文档中指向当前项目。

在根目录复核

```sh
python -m pytest -q tests/test_review_gate.py
```

## 使用范围与维护

仅读取随仓样例。不连接公网链，不使用钱包、私钥或真实发布目标。 文件比对只在当前浏览器完成。页面不连接钱包、不发交易，也不确认当前在线内容。

修改案例后重新运行两个离线模式，保留原始证据和来源清单。官网继续承载历史工作台，产品页在独立 gh-pages 分支。

ClueTide · 源码采用 MIT 许可。第三方组件各自保留原许可。
