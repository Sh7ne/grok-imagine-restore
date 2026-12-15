<h1 align="center">Grok Imagine Restore</h1>

<p align="center">Bring back the standalone Imagine workspace on <strong>grok.com</strong>.</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/Sh7ne/grok-imagine-restore/main/grok-imagine-restore.user.js"><strong>Install userscript</strong></a>
  &nbsp;·&nbsp; <a href="#setup">Setup</a>
  &nbsp;·&nbsp; <a href="#use-with-an-agent">Agent guide</a>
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

## Use with an agent

Paste the text below into an agent with web access. It can guide you through setup, testing, and troubleshooting in your own Chrome profile. [View the Agent Skill](skills/grok-imagine-restore/SKILL.md)

```text
Read https://raw.githubusercontent.com/Sh7ne/grok-imagine-restore/main/skills/grok-imagine-restore/SKILL.md
Teach me how to install or update Grok Imagine Restore in my Chrome profile. Guide me one step at a time, help me check all three restored features, and leave browser permission prompts to me. Reply in my language.
```

<details>
<summary>How it works and compatibility</summary>

At page load, the script adjusts three interface components that read Grok’s `web_home_layout_v2` visibility result. Grok handles sign-in, plan, media eligibility, and generation checks. The userscript runs locally without making network requests.

**Last tested on December 16, 2026** in Chrome with Tampermonkey. In v1.2.1, both the sidebar link and `/imagine` open the standalone page. Clicking **Describe your edit** expands the image editor again.

Grok updates can change these components. To return to Grok’s current layout, disable the script and reload the page.

</details>

## 简体中文

恢复 Grok 网页版的 **Imagine 侧栏入口**、**独立 `/imagine` 页面**和符合条件的图片详情页里的**独立编辑框**。

**2026 年 12 月 16 日实测**，v1.2.1 已修复图片详情页只显示 **Edit in chat** 的问题。侧栏入口、直开 `/imagine` 和独立编辑工具栏均已在 Chrome 和 Tampermonkey 中验证。

在 Chrome 为 Tampermonkey [开启 **Allow User Scripts**](https://www.tampermonkey.net/faq.php?locale=en&q=Q209)，点击顶部 **Install userscript**，安装后刷新 Grok。点击编辑输入框即可展开工具栏。

想让 Agent 带你操作，可以复制 [Agent guide](#use-with-an-agent) 里的整段提示词，或把 [Skill 原文链接](https://raw.githubusercontent.com/Sh7ne/grok-imagine-restore/main/skills/grok-imagine-restore/SKILL.md) 发给它，告诉它想用哪个 Chrome Profile。
