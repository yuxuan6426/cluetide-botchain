# cluetide-botchain · Agent guide

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/cluetide-botchain/)

智能体改了文案，合作方批了稿。ClueTide 把每次审批绑定到一份具体文件，交付后，任何拿到验收包的人都能复查收到的是哪一版。 仅读取随仓样例。不连接公网链，不使用钱包、私钥或真实发布目标。

- Work from the repository root. Use `python scripts/reuse.py list` or `python scripts/reuse.py search integrity`. Lookup requires Python 3.9+ only.
- Run `python scripts/reuse.py show integrity` for the task “Did the delivered bytes match revision 3?”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Use the included fixtures only. Do not connect to a public chain, use wallet credentials or publish anything. File comparison stays in this browser. No wallet, transactions or checks of the current live site.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Rerun both offline modes after fixture changes. Preserve original evidence and provenance files. The original site hosts the historical workbench. Publish the tour only from gh-pages.

ClueTide · MIT source. Third-party components keep their licenses.

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/cluetide-botchain/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
