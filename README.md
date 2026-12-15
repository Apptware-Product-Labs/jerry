# Veriq

**The AI QA desktop app.** Give Veriq a ticket or a flow to check: an AI agent tests your web app in a real browser while you watch, records each check with evidence, files bugs to Jira, GitHub or Linear when you say so, and writes the QA report. Your saved tests then run again without the AI.

> Early builds for QA teams and pilots, from Apptware Product Labs. Expect rough edges and tell us about them.

## Download

**[Latest build: 1.0.0-alpha.5 →](https://github.com/Apptware-Product-Labs/veriq-releases/releases/tag/v1.0.0-alpha.5)** (all builds: [Releases](https://github.com/Apptware-Product-Labs/veriq-releases/releases))

| Your computer | Download |
|---|---|
| Mac with Apple silicon (M1 or later) | [Veriq-1.0.0-alpha.5-arm64.dmg](https://github.com/Apptware-Product-Labs/veriq-releases/releases/download/v1.0.0-alpha.5/Veriq-1.0.0-alpha.5-arm64.dmg) |
| Windows 10 or 11, 64-bit | [Veriq-1.0.0-alpha.5-win-x64.exe](https://github.com/Apptware-Product-Labs/veriq-releases/releases/download/v1.0.0-alpha.5/Veriq-1.0.0-alpha.5-win-x64.exe) |
| Linux, 64-bit | [AppImage](https://github.com/Apptware-Product-Labs/veriq-releases/releases/download/v1.0.0-alpha.5/Veriq-1.0.0-alpha.5-linux-x86_64.AppImage) or [.deb for Debian and Ubuntu](https://github.com/Apptware-Product-Labs/veriq-releases/releases/download/v1.0.0-alpha.5/Veriq-1.0.0-alpha.5-linux-amd64.deb) |

Intel Macs are not built yet.

## Install

These builds are **not signed yet**, so your computer warns you the first time. That's expected.

**Mac**
1. Open the `.dmg` and drag **Veriq** to **Applications**.
2. Open Veriq. If macOS says it "is damaged" or "can't be opened", either:
   - go to **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to the message about Veriq, or
   - run this once in Terminal, then open Veriq again:
     ```bash
     xattr -dr com.apple.quarantine /Applications/Veriq.app
     ```

**Windows**
1. Run the `.exe`.
2. If you see "Windows protected your PC", click **More info**, then **Run anyway**.
3. Follow the installer. Veriq then appears in the Start menu.

**Linux**
- AppImage: `chmod +x Veriq-*.AppImage`, then run it.
- Debian or Ubuntu: `sudo apt install ./Veriq-*.deb`.

## Before you start

- **An AI account.** Sign in with a Claude or ChatGPT subscription (Veriq opens the sign-in for you), or add an API key. Without one, saved API tests and Playwright tests still run, but the agent doesn't.
- **Test accounts and test data only.** What the agent reads on the page goes to the AI provider you choose.
- Testing native desktop apps works on Mac only; web testing works everywhere.

## Set up and try it

The **[getting-started guide](GUIDE.md)** takes about 5 minutes: connect an AI account, create a project, save test accounts in the Vault. It then lists things to try, what's new in this build and its known limits.

## Updates

From alpha.6, Veriq checks for a newer build after it starts and once a day, and **Help → Check for Updates…** checks on demand. It tells you and opens the download; nothing installs by itself. Your projects and settings stay when you install a new build over the old one.

## Feedback and problems

Send feedback to your contact at Apptware. If something broke, use **Help → Save a Problem Report…** in Veriq: it writes a file with your version, system and recent errors, with secrets removed, for you to send along with what you were doing. Nothing is uploaded automatically.

This repository holds only the downloads; Veriq's source code is not here.
