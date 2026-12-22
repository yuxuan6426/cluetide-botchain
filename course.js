window.COURSE = {
  "title": [
    "ClueTide · 核对你批准的那一版",
    "ClueTide · Check the release you approved"
  ],
  "kicker": [
    "版本审批与交付核验",
    "Release approval and delivery"
  ],
  "lead": [
    "智能体改了文案，合作方批了稿。ClueTide 把每次审批绑定到一份具体文件，交付后，任何拿到验收包的人都能复查收到的是哪一版。",
    "An agent edits a page and a partner approves it. ClueTide ties that decision to an exact file, so anyone with the acceptance bundle can check which revision was delivered."
  ],
  "heading": [
    "带着一次复核去读源码",
    "Trace a review to its source"
  ],
  "search": [
    "按手里的问题查找命令、预期结果和对应代码。核验前先确认样例和部署配置是否配套。",
    "Find a command, its expected result and the matching code. Pair each fixture with its own deployment profile."
  ],
  "placeholder": [
    "试试 回执、Safe、退出码、恢复",
    "Try receipt, Safe, CI or recovery"
  ],
  "sourceTitle": [
    "三个场景，三种证据",
    "Three distinct records"
  ],
  "source": [
    "合作发布页是 2026 年 10 月 14 日的历史记录。联签与个人审核样例来自本地链 31337。工作台截图是另一次双版本演练。",
    "The launch archive is dated 14 October 2026. Safe and personal review fixtures use local chain 31337. The workbench images come from a separate two-revision run."
  ],
  "rights": [
    "ClueTide · 源码采用 MIT 许可。第三方组件各自保留原许可。",
    "ClueTide · MIT source. Third-party components keep their licenses."
  ],
  "limits": [
    "文件比对只在当前浏览器完成。页面不连接钱包、不发交易，也不确认当前在线内容。",
    "File comparison stays in this browser. No wallet, transactions or checks of the current live site."
  ],
  "guard": [
    "仅读取随仓样例。不连接公网链，不使用钱包、私钥或真实发布目标。",
    "Use the included fixtures only. Do not connect to a public chain, use wallet credentials or publish anything."
  ],
  "name": "ClueTide",
  "repo": "https://github.com/yuxuan6426/cluetide-botchain",
  "drill": false,
  "first": "integrity",
  "runtime": "Python 3.9+",
  "docs": [
    "https://github.com/yuxuan6426/cluetide-botchain/blob/main/README.zh-CN.md",
    "https://github.com/yuxuan6426/cluetide-botchain/blob/main/README.md"
  ],
  "maintain": "https://github.com/yuxuan6426/cluetide-botchain/blob/main/docs/provenance-v0.2.0.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "history": {
    "file": "evidence/complete-mainnet/acceptance-v3.zip",
    "bytes": 9431,
    "sha256": "45c413a90d96b75fe5a4bad5d46f9efe8b446676c0f2fcc8004d5b575520f9bc",
    "versions": [
      {
        "version": 1,
        "bytes": 496,
        "sha256": "9b7d74038f3576412a1f8ee6e48d9a6cab31224fdbeece2f03b6e784c1e94610"
      },
      {
        "version": 2,
        "bytes": 590,
        "sha256": "5358d3ddf2c9e430ba1452f4082fe1c39095ad50a8182f5860ae82eea43a042b"
      },
      {
        "version": 3,
        "bytes": 960,
        "sha256": "09050198ccd76aa3a825c06214ebbac6eeb5c0e5e38ba3f510884b8b7a7884f8"
      }
    ],
    "delivery": {
      "base64": "PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9ImVuIj4KPGhlYWQ+PG1ldGEgY2hhcnNldD0idXRmLTgiPjxtZXRhIG5hbWU9InZpZXdwb3J0IiBjb250ZW50PSJ3aWR0aD1kZXZpY2Utd2lkdGgsIGluaXRpYWwtc2NhbGU9MSI+PHRpdGxlPkNsdWVUaWRlIFBhcnRuZXIgTGF1bmNoPC90aXRsZT48L2hlYWQ+Cjxib2R5Pgo8bWFpbj48aDE+TGF1bmNoIHdpdGggc2hhcmVkIGFjY291bnRhYmlsaXR5LjwvaDE+CjxwPkEgV2ViMyBwcm9qZWN0IHBhZ2UgcHJlcGFyZWQgYnkgYW4gYWdlbnQsIHJldmlld2VkIGJ5IGEgcGFydG5lciwgYW5kIHB1Ymxpc2hlZCB3aXRoIGEgcmVjZWlwdC48L3A+CjxoMj5PdXIgcmVsZWFzZSBjb21taXRtZW50PC9oMj4KPHVsPjxsaT5FdmVyeSBjb250ZW50IGNoYW5nZSBjcmVhdGVzIGEgbmV3IHZlcnNpb24gYW5kIHJlcXVpcmVzIGEgbmV3IHJldmlld2VyIGFwcHJvdmFsLjwvbGk+PGxpPkF1dGhvcml6ZSBvbmUgcHVibGljYXRpb24gYXR0ZW1wdC48L2xpPjxsaT5LZWVwIHRoZSBkZWxpdmVyZWQgZXZpZGVuY2UuPC9saT48L3VsPgo8aDI+RGVsaXZlcnkgZXZpZGVuY2U8L2gyPgo8b2w+PGxpPk9yaWdpbmFsIGZpbGVzIGFuZCB0aGUgZXhlY3V0b3Igc2lnbmF0dXJlOiBjaGVjayBwYWNrYWdlIGNvbnNpc3RlbmN5LjwvbGk+PGxpPkNvbmZpcm1lZCBjaGFpbiByZWNlaXB0OiBjaGVjayB0aGUgYXBwcm92ZWQgdmVyc2lvbiBhbmQgZXhlY3V0aW9uIGF0dGVtcHQuPC9saT48bGk+RG93bmxvYWRlZCBhcnRpZmFjdDogY29tcGFyZSBpdHMgYnl0ZXMgd2l0aCB0aGUgYXBwcm92ZWQgZmlsZS48L2xpPjwvb2w+CjxwPkZpbGUgZXF1YWxpdHkgYW5kIHRoZSBleGVjdXRvciBzdGF0ZW1lbnQgZG8gbm90IGVzdGFibGlzaCBidXNpbmVzcyBxdWFsaXR5LiBUZXN0cyBhbmQgaHVtYW4gcmV2aWV3IGFzc2VzcyBxdWFsaXR5LjwvcD4KPC9tYWluPgo8L2JvZHk+CjwvaHRtbD4K",
      "bytes": 960,
      "sha256": "09050198ccd76aa3a825c06214ebbac6eeb5c0e5e38ba3f510884b8b7a7884f8"
    },
    "integrity": {
      "cmd": "cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip",
      "rc": 0,
      "result": {
        "status": "verified",
        "scope": "offline_acceptance_integrity",
        "task_id": "0x0fd2d90c3d351480ce7d8de15c62285610d40fa532f31b872777fe0528901b02",
        "version_id": 3,
        "attempt_id": "1",
        "receipt_signature_valid": true,
        "stored_artifact_matches": true,
        "current_chain_verified": false,
        "live_artifact_verified": false,
        "observed_at": "2026-10-14T05:16:22.697Z",
        "files": [
          {
            "bytes": 9903,
            "path": "task.json",
            "sha256": "0x7f1190399acf4a8dca62e8d4692c877cd6746fe59f7fd65b90b73e9acbf8e6bb"
          },
          {
            "bytes": 2671,
            "path": "receipt.json",
            "sha256": "0x7d94bc319d152ed452e32f70d9847fc82520c131ee2777bfd58cbfde972f9ecc"
          },
          {
            "bytes": 898,
            "path": "versions/1/manifest.json",
            "sha256": "0x56401b33a09b620103db617dd3989eca3a8f56e915718233501a1753cd3f419e"
          },
          {
            "bytes": 496,
            "path": "versions/1/artifact.html",
            "sha256": "0x9b7d74038f3576412a1f8ee6e48d9a6cab31224fdbeece2f03b6e784c1e94610"
          },
          {
            "bytes": 869,
            "path": "versions/2/manifest.json",
            "sha256": "0x26f37c075f0608d6710a63aac1b226dbb7119b1e0bba1ca2b223605ab863678d"
          },
          {
            "bytes": 590,
            "path": "versions/2/artifact.html",
            "sha256": "0x5358d3ddf2c9e430ba1452f4082fe1c39095ad50a8182f5860ae82eea43a042b"
          },
          {
            "bytes": 1192,
            "path": "versions/3/manifest.json",
            "sha256": "0x32d18560db2207eabbf444ebe347cd4154747db9250b04c3bce5be90643f89e3"
          },
          {
            "bytes": 960,
            "path": "versions/3/artifact.html",
            "sha256": "0x09050198ccd76aa3a825c06214ebbac6eeb5c0e5e38ba3f510884b8b7a7884f8"
          },
          {
            "bytes": 960,
            "path": "published/artifact.html",
            "sha256": "0x09050198ccd76aa3a825c06214ebbac6eeb5c0e5e38ba3f510884b8b7a7884f8"
          }
        ],
        "verifier_version": "0.2.0",
        "checks": {
          "files": "verified",
          "eoa_signature": "verified",
          "contract_signature": "not_applicable",
          "chain_authorization": "not_checked",
          "live_artifact": "not_checked"
        }
      }
    },
    "chain": {
      "cmd": "cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip --require-chain",
      "rc": 2,
      "result": {
        "status": "incomplete",
        "scope": "offline_acceptance_integrity",
        "task_id": "0x0fd2d90c3d351480ce7d8de15c62285610d40fa532f31b872777fe0528901b02",
        "version_id": 3,
        "attempt_id": "1",
        "receipt_signature_valid": true,
        "stored_artifact_matches": true,
        "current_chain_verified": false,
        "live_artifact_verified": false,
        "observed_at": "2026-10-14T05:16:22.697Z",
        "files": [
          {
            "bytes": 9903,
            "path": "task.json",
            "sha256": "0x7f1190399acf4a8dca62e8d4692c877cd6746fe59f7fd65b90b73e9acbf8e6bb"
          },
          {
            "bytes": 2671,
            "path": "receipt.json",
            "sha256": "0x7d94bc319d152ed452e32f70d9847fc82520c131ee2777bfd58cbfde972f9ecc"
          },
          {
            "bytes": 898,
            "path": "versions/1/manifest.json",
            "sha256": "0x56401b33a09b620103db617dd3989eca3a8f56e915718233501a1753cd3f419e"
          },
          {
            "bytes": 496,
            "path": "versions/1/artifact.html",
            "sha256": "0x9b7d74038f3576412a1f8ee6e48d9a6cab31224fdbeece2f03b6e784c1e94610"
          },
          {
            "bytes": 869,
            "path": "versions/2/manifest.json",
            "sha256": "0x26f37c075f0608d6710a63aac1b226dbb7119b1e0bba1ca2b223605ab863678d"
          },
          {
            "bytes": 590,
            "path": "versions/2/artifact.html",
            "sha256": "0x5358d3ddf2c9e430ba1452f4082fe1c39095ad50a8182f5860ae82eea43a042b"
          },
          {
            "bytes": 1192,
            "path": "versions/3/manifest.json",
            "sha256": "0x32d18560db2207eabbf444ebe347cd4154747db9250b04c3bce5be90643f89e3"
          },
          {
            "bytes": 960,
            "path": "versions/3/artifact.html",
            "sha256": "0x09050198ccd76aa3a825c06214ebbac6eeb5c0e5e38ba3f510884b8b7a7884f8"
          },
          {
            "bytes": 960,
            "path": "published/artifact.html",
            "sha256": "0x09050198ccd76aa3a825c06214ebbac6eeb5c0e5e38ba3f510884b8b7a7884f8"
          }
        ],
        "verifier_version": "0.2.0",
        "checks": {
          "files": "verified",
          "eoa_signature": "verified",
          "contract_signature": "not_applicable",
          "chain_authorization": "not_checked",
          "live_artifact": "not_checked"
        },
        "required_check": "chain_authorization"
      }
    }
  },
  "eoa": {
    "file": "fixtures/v2/eoa-acceptance-v3.zip",
    "bytes": 6997,
    "sha256": "770a7890a6e12c578f9b3a7c36dc9be746327791c5f2488e9887181aebc8dc56",
    "versions": [
      {
        "version": 1,
        "bytes": 170,
        "sha256": "241bf274b203b9c454e8e24db0e4ba0c1dbb8df73c8e120014dad51a5fed491b"
      },
      {
        "version": 2,
        "bytes": 170,
        "sha256": "2a56650c3964e02480bb61b6aac7dff4c557e119a18fe2398f7ff9efa410f0db"
      },
      {
        "version": 3,
        "bytes": 170,
        "sha256": "7c638bbbd9799d19174f38f8e6416be0736cb4b2e514ab291b3efe9c492175e8"
      }
    ],
    "delivery": {
      "base64": "PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz1lbj48bWV0YSBjaGFyc2V0PXV0Zi04Pjx0aXRsZT5DbHVlVGlkZSBsb2NhbCByZWxlYXNlPC90aXRsZT48aDE+TG9jYWwgcmVsZWFzZSB2MzwvaDE+PHA+Q2hhaW4gMzEzMzcuIEluZGVwZW5kZW50bHkgdmVyaWZpZWQgZGVsaXZlcnkuPC9wPjwvaHRtbD4=",
      "bytes": 170,
      "sha256": "7c638bbbd9799d19174f38f8e6416be0736cb4b2e514ab291b3efe9c492175e8"
    },
    "integrity": {
      "cmd": "cluetide-release verify fixtures/v2/eoa-acceptance-v3.zip --deployment fixtures/v2/deployment.json",
      "rc": 0,
      "result": {
        "verifier_version": "0.2.0",
        "status": "verified",
        "scope": "offline_acceptance_integrity",
        "task_id": "0xf6bffe2b82f9947baabf65d7b4cc65715903cce8ccfee1fa331daae10fd321df",
        "version_id": 3,
        "attempt_id": "1",
        "receipt_signature_valid": true,
        "stored_artifact_matches": true,
        "current_chain_verified": false,
        "live_artifact_verified": false,
        "checks": {
          "files": "verified",
          "eoa_signature": "verified",
          "contract_signature": "not_applicable",
          "chain_authorization": "not_checked",
          "live_artifact": "not_checked"
        }
      }
    },
    "chain": {
      "cmd": "cluetide-release verify fixtures/v2/eoa-acceptance-v3.zip --deployment fixtures/v2/deployment.json --require-chain",
      "rc": 2,
      "result": {
        "verifier_version": "0.2.0",
        "status": "incomplete",
        "scope": "offline_acceptance_integrity",
        "task_id": "0xf6bffe2b82f9947baabf65d7b4cc65715903cce8ccfee1fa331daae10fd321df",
        "version_id": 3,
        "attempt_id": "1",
        "receipt_signature_valid": true,
        "stored_artifact_matches": true,
        "current_chain_verified": false,
        "live_artifact_verified": false,
        "checks": {
          "files": "verified",
          "eoa_signature": "verified",
          "contract_signature": "not_applicable",
          "chain_authorization": "not_checked",
          "live_artifact": "not_checked"
        },
        "required_check": "chain_authorization"
      }
    }
  },
  "safe": {
    "file": "fixtures/v2/safe-acceptance-v3.zip",
    "bytes": 7330,
    "sha256": "d6e8a9212bed9674f89019145460b217b05e0a7ea0de8872681d9c5855c288b7",
    "versions": [
      {
        "version": 1,
        "bytes": 170,
        "sha256": "241bf274b203b9c454e8e24db0e4ba0c1dbb8df73c8e120014dad51a5fed491b"
      },
      {
        "version": 2,
        "bytes": 170,
        "sha256": "2a56650c3964e02480bb61b6aac7dff4c557e119a18fe2398f7ff9efa410f0db"
      },
      {
        "version": 3,
        "bytes": 170,
        "sha256": "7c638bbbd9799d19174f38f8e6416be0736cb4b2e514ab291b3efe9c492175e8"
      }
    ],
    "delivery": {
      "base64": "PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz1lbj48bWV0YSBjaGFyc2V0PXV0Zi04Pjx0aXRsZT5DbHVlVGlkZSBsb2NhbCByZWxlYXNlPC90aXRsZT48aDE+TG9jYWwgcmVsZWFzZSB2MzwvaDE+PHA+Q2hhaW4gMzEzMzcuIEluZGVwZW5kZW50bHkgdmVyaWZpZWQgZGVsaXZlcnkuPC9wPjwvaHRtbD4=",
      "bytes": 170,
      "sha256": "7c638bbbd9799d19174f38f8e6416be0736cb4b2e514ab291b3efe9c492175e8"
    },
    "integrity": {
      "cmd": "cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json",
      "rc": 0,
      "result": {
        "verifier_version": "0.2.0",
        "status": "verified",
        "scope": "offline_acceptance_integrity",
        "task_id": "0xe736253f213256a63ca47f9716140bc2a3645cb1fba50b1e7837ddcf323dc36a",
        "version_id": 3,
        "attempt_id": "1",
        "receipt_signature_valid": true,
        "stored_artifact_matches": true,
        "current_chain_verified": false,
        "live_artifact_verified": false,
        "checks": {
          "files": "verified",
          "eoa_signature": "verified",
          "contract_signature": "requires_chain_state",
          "chain_authorization": "not_checked",
          "live_artifact": "not_checked"
        }
      }
    },
    "chain": {
      "cmd": "cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json --require-chain",
      "rc": 2,
      "result": {
        "verifier_version": "0.2.0",
        "status": "incomplete",
        "scope": "offline_acceptance_integrity",
        "task_id": "0xe736253f213256a63ca47f9716140bc2a3645cb1fba50b1e7837ddcf323dc36a",
        "version_id": 3,
        "attempt_id": "1",
        "receipt_signature_valid": true,
        "stored_artifact_matches": true,
        "current_chain_verified": false,
        "live_artifact_verified": false,
        "checks": {
          "files": "verified",
          "eoa_signature": "verified",
          "contract_signature": "requires_chain_state",
          "chain_authorization": "not_checked",
          "live_artifact": "not_checked"
        },
        "required_check": "chain_authorization"
      }
    }
  },
  "changed": {
    "file": "fixtures/v2/tampered-acceptance.zip",
    "bytes": 6997,
    "sha256": "b927a2c9324c2dc594c264721d1041a4a87288ad7d8086c54bbe9612a39523d8",
    "versions": [
      {
        "version": 1,
        "bytes": 170,
        "sha256": "241bf274b203b9c454e8e24db0e4ba0c1dbb8df73c8e120014dad51a5fed491b"
      },
      {
        "version": 2,
        "bytes": 170,
        "sha256": "2a56650c3964e02480bb61b6aac7dff4c557e119a18fe2398f7ff9efa410f0db"
      },
      {
        "version": 3,
        "bytes": 170,
        "sha256": "7c638bbbd9799d19174f38f8e6416be0736cb4b2e514ab291b3efe9c492175e8"
      }
    ],
    "delivery": {
      "base64": "PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz1lbj48bWV0YSBjaGFyc2V0PXV0Zi04Pjx0aXRsZT5DbHVlVGlkZSBsb2NhbCByZWxlYXNlPC90aXRsZT48aDE+TG9jYWwgcmVsZWFzZSB2MzwvaDE+PHA+Q2hhaW4gMzEzMzcuIEluZGVwZW5kZW50bHkgdmVyaWZpZWQgZGVsaXZlcnkuPC9wPjwvaHRtbD4h",
      "bytes": 171,
      "sha256": "55400c3aa0e798ce1d63f4e66178882493e3bc0cb5bac2480c49201d7775a13d"
    },
    "integrity": {
      "cmd": "cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json",
      "rc": 1,
      "result": {
        "status": "invalid",
        "error": "Delivered artifact differs"
      }
    },
    "chain": {
      "cmd": "cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json --require-chain",
      "rc": 1,
      "result": {
        "status": "invalid",
        "error": "Delivered artifact differs"
      }
    }
  }
};
