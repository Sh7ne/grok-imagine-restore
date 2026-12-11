<h1 align="center">Grok Imagine Restore</h1>

<p align="center">Bring back the standalone Imagine workspace on <strong>grok.com</strong>.</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/Sh7ne/grok-imagine-restore/main/grok-imagine-restore.user.js"><strong>Install userscript</strong></a>
  &nbsp;·&nbsp; <a href="#setup">Setup</a>
  &nbsp;·&nbsp; <a href="#简体中文">简体中文</a>
</p>

## What it restores

| Where | What you get |
| --- | --- |
| Sidebar | **Imagine** in Grok’s main navigation. |
| Standalone page | [Open `/imagine`](https://grok.com/imagine) directly. |
| Image details | **Describe your edit** on eligible images. Click the field to expand the toolbar. |

## Setup

1. Install [Tampermonkey](https://www.tampermonkey.net/) and turn on [**Allow User Scripts**](https://www.tampermonkey.net/faq.php?locale=en&q=Q209) in its Chrome extension details.
2. Choose **Install userscript** above and confirm in Tampermonkey.
3. Reload Grok and open [Imagine](https://grok.com/imagine).

If you’ve installed a local copy before, disable it in Tampermonkey before enabling this one.

<details>
<summary>How it works and compatibility</summary>

At page load, the script adjusts three interface components that read Grok’s `web_home_layout_v2` visibility result. Grok handles sign-in, plan, media eligibility, and generation checks. The userscript runs locally without making network requests.

Verified in Chrome with Tampermonkey against Grok builds observed on December 8 and 12, 2026. Grok updates can change these components. To return to Grok’s current layout, disable the script and reload the page.

</details>

## 简体中文

恢复 Grok 网页版的 **Imagine 侧栏入口**、**独立 `/imagine` 页面**和符合条件的图片详情页里的**独立编辑框**。

在 Chrome 为 Tampermonkey [开启 **Allow User Scripts**](https://www.tampermonkey.net/faq.php?locale=en&q=Q209)，点击顶部 **Install userscript**，安装后刷新 Grok。点击编辑输入框即可展开工具栏。
