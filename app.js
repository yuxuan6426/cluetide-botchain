(() => {
  const I18N = {
    zh: {
  "brand.title": "cluetide-botchain",
  "nav.lab": "核心交互",
  "nav.arch": "系统蓝图",
  "nav.links": "资源与生态",
  "nav.prompt": "AI 接入",
  "hero.title": "把审批锁死到确切字节与版本，无钱包离线 1 秒识别一字节篡改",
  "hero.lead": "将人工审批绑定到确切版本、清单哈希与截止期，支持 EOA 与 Safe 1.4.1（2-of-3）评审及一次性消费发布；完整保留 cluetide.vercel.app 历史主网三版本实证直链。",
  "hero.ctaPrimary": "复制 AI 接入指令",
  "hero.ctaSecondary": "查看 GitHub 仓库",
  "v1.t": "确切字节一次性授权",
  "v1.d": "审批与版本/清单/截止期绑定，执行者仅可消费一次杜绝调包。",
  "v2.t": "EOA + Safe 1.4.1 多签",
  "v2.d": "原生验证 ERC-1271 反馈与 Safe ExecutionSuccess 内层成功态。",
  "v3.t": "严格分层退出码 (0 / 1 / 2)",
  "v3.d": "离线通过 exit 0、一字节篡改 exit 1、CI 缺链态 exit 2。",
  "lab.title": "三版本验真、Safe 多签与 1 字节篡改交互台",
  "arch.title": "纯矢量发布授权与离线验真闭环",
  "links.title": "线上 Vercel 实证站点、离线证据与生态链接",
  "prompt.title": "一句话交给 Coding Agent 离线核验 v3 验收包",
  "prompt.body": "使用 https://github.com/yuxuan6426/cluetide-botchain 的本地副本，先读 AGENTS.md（严禁连公链或用钱包凭据），运行 python scripts/reuse.py show integrity 并安装 Python 3.12 包后执行 cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip 与 tampered-acceptance.zip，汇报 960B 匹配与 1 字节篡改 exit 1。",
  "prompt.copy": "复制指令",
  "prompt.copied": "已复制 ✓",
  "hero.ctaExtra": "打开线上 v3 实证任务 (Vercel) ↗",
  "tab.v3": "01 主网 v3 验收包 (exit 0)",
  "panel.v3": "BOT Mainnet 677 历史实证：原件与交付均为 960 B，回执签名有效，记录时间 2026-10-14 05:16:22 UTC；离线验证返回 exit 0（与实时站点核对分开报告）。",
  "tab.tamper": "02 一字节篡改即拒 (exit 1)",
  "panel.tamper": "交付制品被改动哪怕 1 个字节，独立验真器立即检出摘要不匹配并返回 exit 1，零钱包零联网即可复现。",
  "tab.safe": "03 Safe 2-of-3 多签 (exit 2)",
  "panel.safe": "支持真实 Safe 1.4.1 三签二（Protocol Kit 8.0.7 + ERC-1271）；CI 中追加 --require-chain 时若离线缺链态严格返回 exit 2（绝不隐式联网）。",
  "tab.demo": "04 本地 Anvil 全角色实演",
  "panel.demo": "一条命令启动 127.0.0.1:8787、Anvil、Witness v2 与官方 Safe 1.4.1，免 Docker 免浏览器钱包走通全角色流程。",
  "l0.t": "线上历史实证站点 (cluetide.vercel.app)",
  "l0.d": "无需钱包直接浏览历史 BOT Mainnet 三版本案例",
  "l1.t": "固定 v3 版本实证任务直链",
  "l1.d": "2026-10-14 05:16:22 UTC · 合约 0xca71b777...07281",
  "l2.t": "llms.txt · agent.json 离线索引",
  "l2.d": "面向 Coding Agent 的协议与验证入口",
  "l3.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "跨宿主自生长技能细胞协议与参考工作区"
},
    en: {
  "brand.title": "cluetide-botchain",
  "nav.lab": "Lab",
  "nav.arch": "Blueprint",
  "nav.links": "Resources",
  "nav.prompt": "AI Prompt",
  "hero.title": "Bind Approval to Exact Bytes and Catch 1-Byte Tampering Offline",
  "hero.lead": "Ties EOA or Safe 1.4.1 (2-of-3) review decisions to exact artifact digests and deadlines with single-consumption release and an offline CLI verifier—preserving the live cluetide.vercel.app v3 mainnet case.",
  "hero.ctaPrimary": "Copy AI Prompt",
  "hero.ctaSecondary": "Open GitHub Repo",
  "v1.t": "Exact-Byte Once-Only Auth",
  "v1.d": "Binds version, manifest digest, and deadline so authorization cannot be replayed.",
  "v2.t": "EOA + Safe 1.4.1 Review",
  "v2.d": "Verifies ERC-1271 feedback messages and inner Safe ExecutionSuccess events.",
  "v3.t": "Strict Exit Codes (0 / 1 / 2)",
  "v3.d": "Exit 0 valid offline, exit 1 on 1-byte tamper, exit 2 when --require-chain lacks RPC.",
  "lab.title": "Three-Revision, Safe 1.4.1 & 1-Byte Tamper Lab",
  "arch.title": "Pure-Vector Approval & Verification Loop",
  "links.title": "Live Vercel App, Offline Evidence & Ecosystem",
  "prompt.title": "One-Click AI-Native Offline v3 Verification",
  "prompt.body": "Use a checkout of https://github.com/yuxuan6426/cluetide-botchain, read AGENTS.md (never connect to public chains or wallets), run `python scripts/reuse.py show integrity`, install with Python 3.12, and verify both acceptance-v3.zip (960 B, exit 0) and tampered-acceptance.zip (exit 1).",
  "prompt.copy": "Copy Prompt",
  "prompt.copied": "Copied ✓",
  "hero.ctaExtra": "Open Live v3 Case (Vercel) ↗",
  "tab.v3": "01 Mainnet v3 (exit 0)",
  "panel.v3": "Historical BOT Mainnet 677 proof: original & delivered both 960 B, valid receipt signature at 2026-10-14 05:16:22 UTC; offline check returns exit 0.",
  "tab.tamper": "02 1-Byte Tamper (exit 1)",
  "panel.tamper": "Changing even 1 delivered byte fails digest verification immediately with exit 1—reproducible offline with zero wallet.",
  "tab.safe": "03 Safe 2-of-3 (exit 2)",
  "panel.safe": "Supports Safe 1.4.1 2-of-3 review (Protocol Kit 8.0.7 + ERC-1271); --require-chain exits 2 offline unless --online RPC is opted in.",
  "tab.demo": "04 Local Anvil Demo",
  "panel.demo": "One command starts 127.0.0.1:8787, Anvil, Witness v2, and Safe 1.4.1 with zero Docker or browser wallet.",
  "l0.t": "Live Historical Web App (cluetide.vercel.app)",
  "l0.d": "Browse the historical BOT Mainnet case with no wallet",
  "l1.t": "Fixed-Version v3 Task Deep Link",
  "l1.d": "2026-10-14 05:16:22 UTC · Contract 0xca71b777...07281",
  "l2.t": "llms.txt & agent.json",
  "l2.d": "Machine-readable verifier index for Coding Agents",
  "l3.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "Cross-harness self-growing skill cell protocol"
}
  };
  const TAB_CMDS = {"v3":"cluetide-release verify evidence/complete-mainnet/acceptance-v3.zip","tamper":"cluetide-release verify fixtures/v2/tampered-acceptance.zip --deployment fixtures/v2/deployment.json","safe":"cluetide-release verify fixtures/v2/safe-acceptance-v3.zip --deployment fixtures/v2/deployment.json --require-chain","demo":"python scripts/demo.py"};
  const TITLES = {"zh":"ClueTide BOTChain — 精确版本发布授权与离线防篡改验真","en":"ClueTide BOTChain — Exact-Version Release Authorization & Verifier"};
  const EN_HREFS = {};

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = "v3";

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) diagram.src = `assets/workflow-${lang}-${theme}.svg`;
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    Object.entries(EN_HREFS).forEach(([idx, pair]) => {
      const a = document.getElementById('eco-link-' + idx);
      if (a) a.href = lang === 'en' ? pair.en : pair.zh;
    });
    if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
    if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
      if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(promptEl.textContent || ''); } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
