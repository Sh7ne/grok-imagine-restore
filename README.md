# Grok Imagine Restore

A Tampermonkey userscript for `grok.com` that restores three parts of the standalone Imagine interface when Grok’s home layout hides them:

- The **Imagine** button in the sidebar.
- Direct access to [grok.com/imagine](https://grok.com/imagine).
- The **Describe your edit** composer on eligible image detail pages.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome, enable **Allow User Scripts** in Tampermonkey’s extension details. [Tampermonkey setup instructions](https://www.tampermonkey.net/faq.php?locale=en&q=Q209)
2. Open the [userscript](https://raw.githubusercontent.com/Sh7ne/grok-imagine-restore/main/grok-imagine-restore.user.js) and click **Install**. If you previously installed a local copy, disable it in the Tampermonkey dashboard first.
3. Reload Grok and check the sidebar, the direct Imagine URL, and an image’s edit composer. Clicking the edit input expands the toolbar.

## How it works

The script changes how three page components read Grok’s `web_home_layout_v2` visibility result. The change lives in the page and runs at document start. The script makes no network requests and leaves Grok’s sign-in, plan, media eligibility, and generation checks in effect.

Tested in Chrome with Tampermonkey. Version 1.2.0 recognizes the relevant frontend modules from the December 8 and 12, 2026 builds. A future Grok deployment can change these modules. To return to the stock interface, disable the userscript and reload Grok.

## 简体中文

这个脚本可恢复 Grok 网页版的 **Imagine 侧栏入口**、**独立 `/imagine` 页面**和符合条件的图片详情页里的**独立编辑框**。在 Chrome 为 Tampermonkey 开启 **Allow User Scripts**，安装上面的脚本，然后刷新 Grok。点击编辑输入框会展开工具栏。
