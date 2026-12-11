---
name: grok-imagine-restore
description: Teach users to install, verify, troubleshoot, update, or disable the Grok Imagine Restore Tampermonkey userscript in their chosen Chrome profile. Use when the Imagine sidebar entry is missing, /imagine redirects to chat, or image details only offer Edit in chat.
---

# Grok Imagine Restore

Coach the user in their language, one step at a time. If they ask for hands-on help and browser tools are available, operate in the chosen Chrome profile. Confirm the profile before installing or changing a script. Leave sign-in and extension permission prompts to the user.

## Install or update

1. If Tampermonkey is missing in the target profile, install it from the official store linked by [Tampermonkey](https://www.tampermonkey.net/). If it’s already installed, go to its Chrome extension details. Have the user confirm **Allow User Scripts** is on. If the switch is missing, check the setup instructions for their Chrome version. If it’s locked by an organization, direct the user to their administrator. [Tampermonkey setup instructions](https://www.tampermonkey.net/faq.php?locale=en&q=Q209)
2. Open the [published userscript](https://raw.githubusercontent.com/Sh7ne/grok-imagine-restore/main/grok-imagine-restore.user.js) in that same profile and confirm **Install** or **Update** in Tampermonkey. If Chrome displays or downloads the script file, save it as `grok-imagine-restore.user.js` and import it through **Tampermonkey Dashboard → Utilities → Import from file**. If an older local copy is enabled under a different name, disable that copy so only one is active.
3. Reload Grok in the same profile after Tampermonkey shows the script as enabled. A full reload lets it run at document start. Each Chrome profile needs its own enabled copy.

## Verify the three features

1. Open [Grok](https://grok.com/) and confirm **Imagine** appears in the sidebar. Click it to enter the standalone workspace.
2. In a fresh tab, open [grok.com/imagine](https://grok.com/imagine). Wait for the page to render and confirm the final address stays on `/imagine` and the Imagine composer is visible.
3. Open an existing eligible image from that account. Look for **Describe your edit** in the independent image page. Click the field to expand the editing toolbar. For verification, stop once the controls appear. For a real edit, let the user describe the change and select **Edit** when ready.

Report which checks passed and which could not be observed. If the account has no eligible image available, report the edit check as unverified.

## Troubleshoot or undo

- **The script isn’t listed on the Grok tab.** Confirm the Chrome profile, Tampermonkey’s access to `grok.com`, **Allow User Scripts**, and the script’s enabled status. Reload the tab after any change.
- **The script runs but a route or editor still differs.** Compare the installed version to `@version` in the [published script](https://raw.githubusercontent.com/Sh7ne/grok-imagine-restore/main/grok-imagine-restore.user.js), check for duplicate scripts, and retest after a full reload. The editor toolbar expands when the input is focused. Some media are ineligible for editing.
- **The latest script still fails.** Check the [project README](https://github.com/Sh7ne/grok-imagine-restore#readme) for compatibility notes. Report the Chrome and script versions, which check failed, the route without private identifiers, and any visible error. A Grok deployment can change the frontend modules the script recognizes. Treat Grok’s sign-in, plan, media eligibility, and generation checks as authoritative.
- **Return to Grok’s current layout.** Disable **Grok Imagine Restore** in the Tampermonkey dashboard and reload Grok.
