# Third-party notices

ClueTide source is distributed under the repository MIT license. Dependency packages retain their own copyright and license files.

- Safe smart-account contracts 1.4.1: LGPL-3.0. The local demo deploys bytecode from the official `@safe-global/safe-contracts` distribution. Source: https://github.com/safe-global/safe-smart-account/tree/v1.4.1 . The contracts are not modified by ClueTide.
  ClueTide reads only the packaged contract JSON (ABI and deployment bytecode). It does not import the legacy ethers bindings. The npm override applies only to that artifact package's otherwise unused peer. The actual Safe reviewer uses Protocol Kit and viem. Recheck dependency compatibility before adding any ethers-based bindings.
- Safe Protocol Kit 8.0.7: MIT, distributed through `@safe-global/protocol-kit`.
- Solidity/solc-js 0.8.30: GPL-3.0, used as a build tool. Foundry 1.8.6: MIT/Apache-2.0, used as a local development tool.
- React, Vite, viem, Playwright, FastAPI, Web3.py and other dependencies retain the notices included in their installed packages and lockfile distributions.

Source provenance and historical evidence attribution are recorded in `source-manifest.json`, `provenance/`, and `docs/provenance-v0.2.0.md`. Downloaded tool archives and node_modules are not republished as ClueTide source.
