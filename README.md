<img src="images/icon.png" width="80" alt="">

# Jerry

**The AI QA desktop app.** Give Jerry a ticket or a flow to check: an AI agent tests your web app in a real browser while you watch, records each check with evidence, files bugs to Jira, GitHub or Linear when you say so, and writes the QA report. Your saved tests then run again without the AI.

> Early builds for QA teams and pilots, from Apptware Product Labs. Expect rough edges and tell us about them.

> **Jerry was called Veriq** until alpha.5. He is named after a golden retriever: the dog-eared J in the logo is his ear. Jerry installs over Veriq and keeps your projects, test cases and vault: see [Coming from Veriq?](#coming-from-veriq)

## See it in action

**Tell it what to test.** Describe a flow in plain words, paste a ticket, or start from a command.

![Starting a test session](images/00-new-session.png)

**It tests in a real browser and shows its evidence.** Each check is passed, failed or blocked, with screenshots; here it verified ticket SHOP-12 on a demo shop and found five failures.

![A finished session: findings on the left, checks with evidence on the right](images/01-session-checks.png)

**Every step can be replayed**, and exported as a video.

![Replaying a session](images/02-replay.png)

**Bugs come with steps and evidence**, ready to file to Jira, GitHub or Linear when you click File.

![The bug list](images/03-bugs.png)

**Saved tests run again without the AI**, alone or as collections, and can become Playwright tests.

![Test cases and collections](images/04-test-cases.png)

**Tickets read the way your tracker expects**, from a template you can change, with a live preview.

![Editing a ticket template](images/05-ticket-template.png)

**Secrets stay in the Vault.** The agent uses test accounts and keys without ever seeing them.

![The vault](images/06-vault.png)

Screenshots of Jerry testing a demo shop.

## Download

**[Latest build: 1.0.0-alpha.8 →](https://github.com/Apptware-Product-Labs/veriq-releases/releases/tag/v1.0.0-alpha.8)** (all builds: [Releases](https://github.com/Apptware-Product-Labs/veriq-releases/releases))

| Your computer | Download |
|---|---|
| Mac with Apple silicon (M1 or later) | [Jerry-1.0.0-alpha.8-arm64.dmg](https://github.com/Apptware-Product-Labs/veriq-releases/releases/download/v1.0.0-alpha.8/Jerry-1.0.0-alpha.8-arm64.dmg) |
| Windows 10 or 11, 64-bit | [Veriq-1.0.0-alpha.5-win-x64.exe](https://github.com/Apptware-Product-Labs/veriq-releases/releases/download/v1.0.0-alpha.5/Veriq-1.0.0-alpha.5-win-x64.exe) (Jerry for Windows is coming) |
| Linux, 64-bit | [AppImage](https://github.com/Apptware-Product-Labs/veriq-releases/releases/download/v1.0.0-alpha.5/Veriq-1.0.0-alpha.5-linux-x86_64.AppImage) or [.deb for Debian and Ubuntu](https://github.com/Apptware-Product-Labs/veriq-releases/releases/download/v1.0.0-alpha.5/Veriq-1.0.0-alpha.5-linux-amd64.deb), alpha.5 (Jerry for Linux is coming) |

Intel Macs are not built yet.

## Install

These builds are **not signed yet**, so your computer warns you the first time. That's expected.

**Mac**
1. Open the `.dmg` and drag **Jerry** to **Applications**.
2. Open Jerry. If macOS says it "is damaged" or "can't be opened", either:
   - go to **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to the message about Jerry, or
   - run this once in Terminal, then open Jerry again:
     ```bash
     xattr -dr com.apple.quarantine /Applications/Jerry.app
     ```

**Windows**
1. Run the `.exe`.
2. If you see "Windows protected your PC", click **More info**, then **Run anyway**.
3. Follow the installer. Jerry then appears in the Start menu.

**Linux**
- AppImage: `chmod +x Jerry-*.AppImage`, then run it.
- Debian or Ubuntu: `sudo apt install ./Jerry-*.deb`.

## Coming from Veriq?

Install Jerry the same way; your projects, test cases and vault carry over. Then:

- **Mac:** delete the old **Veriq** app from Applications. If macOS asks whether Jerry may use "Veriq Safe Storage" in your keychain, click **Always Allow**: it holds the key that encrypts your vault. Desktop app testing needs Screen Recording granted to Jerry again.
- **Windows:** the Jerry installer updates Veriq in place. If Veriq still shows in the Start menu afterwards, uninstall it in **Settings → Apps**; your data stays.

alpha.5 and earlier, called Veriq, stay on the [Releases](https://github.com/Apptware-Product-Labs/veriq-releases/releases) page.

## Before you start

- **An AI account.** Sign in with a Claude or ChatGPT subscription (Jerry opens the sign-in for you), or add an API key. Without one, saved API tests and Playwright tests still run, but the agent doesn't.
- **Test accounts and test data only.** What the agent reads on the page goes to the AI provider you choose.
- Testing native desktop apps works on Mac only; web testing works everywhere.

## Piloting Jerry?

Follow **[the pilot guide](PILOT.md)**: a checklist to start, seven short missions on your own app (verify a ticket, hunt for bugs, file a ticket, save and rerun tests, quality checks, the report), and the questions we'd like answered after each.

## Set up and try it

The **[getting-started guide](GUIDE.md)** takes about 5 minutes: connect an AI account, create a project, save test accounts in the Vault. It then lists things to try, what's new in this build and its known limits.

## Updates

Jerry checks for a newer build after it starts and once a day, and **Help → Check for Updates…** checks on demand. It tells you and opens the download; nothing installs by itself. Your projects and settings stay when you install a new build over the old one.

## Feedback and problems

Post feedback, questions and ideas in [Discussions](https://github.com/Apptware-Product-Labs/veriq-releases/discussions), or send it to your contact at Apptware. If something broke, use **Help → Save a Problem Report…** in Jerry: it writes a file with your version, system and recent errors, with secrets removed, to attach to a Discussions post with what you were doing. Nothing is uploaded automatically.

This repository holds only the downloads; Jerry's source code is not here.
