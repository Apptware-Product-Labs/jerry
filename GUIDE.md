# Trying Jerry: a guide for QA

This is an early build (**1.0.0-alpha.14**). Please use it on real testing work and tell us what helped, what got in the way and what broke.

## Get the installer

Download the file for your computer from the release page (Releases, `v1.0.0-alpha.14`). Alpha.13 is Mac only; on Windows and Linux use `v1.0.0-alpha.5` until Jerry builds for them follow:

| Computer | File |
|---|---|
| Mac with Apple silicon (M1 or later) | the `.dmg` |
| Windows 10 or 11 (64-bit) | the `.exe` |
| Linux (64-bit) | the `.AppImage`, or the `.deb` for Debian and Ubuntu |

The builds are **not signed** yet, so each OS warns you the first time:

- **macOS:** open the `.dmg` and drag Jerry to Applications. If macOS says the app "is damaged" or "can't be opened", run this once in Terminal, then open it again:

  ```bash
  xattr -dr com.apple.quarantine /Applications/Jerry.app
  ```

  Or, without Terminal: try to open Jerry once, then go to **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to the message about Jerry.

- **Windows:** run the `.exe` installer. If SmartScreen says "Windows protected your PC", click **More info**, then **Run anyway**, and follow the installer's steps (you can choose the folder). Jerry then appears in the Start menu.
- **Linux:** make the AppImage executable (`chmod +x Jerry-*.AppImage`) and run it, or install the `.deb` with `sudo apt install ./Jerry-*.deb`.

Intel Macs are not built yet.


## Set up (5 minutes)

1. **Connect an AI account** in Settings → Accounts. Sign in with Claude Code or Codex (Jerry opens the sign-in for you), or add an API key, or an agent CLI you already use.
2. **Create a project** for the app you test: its name and the URL of each environment (local, staging…). Mark production URLs as production: Jerry then refuses saved secrets there unless you allow them.
3. **Save test accounts in the Vault**: sign-ins, API keys, OAuth clients and test databases. The agent uses them without ever seeing the values. You can also skip this: the agent asks on a card when it needs an account.

Use test accounts and test data only. Don't point Jerry at production data you aren't allowed to use with an AI service: what the agent reads on the page goes to the AI provider you chose.

## Things to try

- **Test a ticket:** paste a ticket or connect Jira/Linear, then type `/qa` and the ticket key or text in a new session. The agent investigates, proposes a plan for your OK, runs it and records checks and bugs.
- **Explore a flow:** "Sign in as a customer, buy the cheapest item and check the receipt". Watch the live view, and use **Take control** to step in.
- **Quality:** `/a11y`, `/visual`, `/perf`, `/security`, `/ai` on any page.
- **Automate:** after a session, **Automate** turns its steps into a Playwright test Jerry runs to prove it. A failed run keeps a trace you can open.
- **Regression:** save checks as test cases, group them in collections and run them again in parallel.
- **Report:** **Report** exports a QA execution report (PDF, HTML or Markdown) with evidence and the environment.

New in alpha.14:

- **Cursor limits on the Usage page:** with Cursor connected, Usage → Limits shows what's left of your Cursor plan this billing month: overall, Cursor's own models and other models, with the reset date. Jerry reads it with the sign-in you already have.
- **More agents in Cost and Tokens:** agent CLIs that report their tokens or cost now count there too. Cursor doesn't report them yet, so its use shows under Limits.

New in alpha.13:

- **Cursor connects like Claude:** if you have Cursor, it shows under Settings → Providers → Add provider → Found on this Mac. One click installs Cursor's agent CLI if it's missing and opens the Cursor sign-in in your browser. Then pick Cursor in the model menu and run a session; Jerry's QA tools run without extra prompts.
- **Menus above the live browser:** the ⋯ and viewport menus in the live panel no longer open behind the page.
- **The real Cursor icon**, readable in dark mode.

New in alpha.12:

- **Usage:** a new page in the sidebar shows what each Claude and Codex sign-in has left (session, weekly and monthly limits, with the time until each resets and whether you're using it faster than the window allows), and what Jerry's sessions cost and used, by day, account, project and model.
- **Cursor as the AI:** under Settings → Providers → Agent CLI, Jerry can use the Cursor CLI (`agent`) with your Cursor sign-in.
- **Steadier sign-in checks:** with several Claude accounts, Jerry no longer shows a blank "could not read the sign-in status" at startup.

New in alpha.11:

- **Secrets on a private card:** when a test needs something only you have (a PIN or MPIN, a security answer, an invite code, a test card), Jerry asks on a card in the session instead of in chat. What you type goes straight into the encrypted vault and Jerry fills it in without the AI seeing it. Try a flow that needs a PIN or a second factor you hold.
- **Sign-in fields right in the card:** with no saved account, type the email and password on the card itself and press **Save securely**.

New in alpha.10:

- **A much smaller download:** about 100 MB instead of 340 MB. The AI engine you use (Claude Code or Codex) downloads the first time Jerry needs it, once, with a progress bar at the bottom left. It takes under a minute on a normal connection. If you're already signed in to Claude Code or Codex on this Mac, it starts as soon as Jerry opens.

New in alpha.9:

- **Jerry's own colours:** the logo's navy and gold run through the app. In dark mode the background is the logo's deep navy and the main buttons are gold; in light mode the main buttons are navy with orange highlights.
- **The logo in the app:** the Jerry mark and name sit at the top of the sidebar.

New in alpha.8:

- **A clean, cool default theme:** Jerry (cool white) and Jerry Night (blue-black), with the logo's navy as the accent. It follows your Mac's light or dark mode. If you picked a theme yourself in Settings → Appearance, you keep it.

New in alpha.7:

- **The Jerry logo:** the word Jerry with a gold, dog-eared J. It is the app icon on macOS, Windows and Linux, and on the phone companion.

New in alpha.6:

- **The name Jerry**, with a new icon.
- **Update check:** Jerry looks for a newer build after it starts and once a day, and **Help → Check for Updates…** checks on demand. It tells you and opens the download; nothing installs by itself.
- **Help menu:** links to this guide and to the downloads page.

New in alpha.5:

- **Share a project through Git:** project menu → **Save to folder…** (your app's repository, say). Test cases, collections, environments and templates become plain files with no secrets; while linked, edits flow both ways, and the project menu commits, pulls, pushes and switches branches, with the changes described in words.
- **Run collections in CI without the AI:** `jerry-run` runs a collection's API tests and the cases with a kept Playwright test, headless, with JUnit output.
- **Something went wrong?** Help → Save a Problem Report… writes a file with your version, system and recent errors (no secrets). Send it to us with what you were doing.
- **Ticket templates:** Templates → Tickets. Bugs you file and the QA review you post on a ticket read like a GitHub, Jira or Linear issue; customise the headings and sections, and pick a template in the File ticket and comment dialogs.
- **Copy on AI replies:** a Copy button under each reply copies it as Markdown.

New in alpha.4, from your feedback:

- **Vault values per environment:** one entry holds its username, password or key for each environment; Jerry picks the right one for the page or run.
- **Several users in one session:** "the admin approves what the customer ordered". The agent opens a private browser per user, and the live view has a tab per user.
- **Collections:** drag cases onto a collection, reorder them, use folders, and export a collection as Markdown, CSV, Excel or a Playwright spec.
- **Report templates:** Report templates in the sidebar. Give the agent a report your team already uses and it drafts a template for you to review; exports can include video clips of the steps before each bug.
- **Editable tickets:** filing a bug opens the ticket as it will be filed, to edit and choose attachments (video for Jira and Linear). After testing a ticket, Report → "Comment on KEY…" posts a QA comment with proof.
- **API tests:** Test cases → Import API tests (OpenAPI, Swagger, Postman), or Report → "Save API calls as tests" in a session. Jerry runs them itself, many at once, with no AI.

## What we want to hear

For each piece of feedback, say what you were doing, what you expected and what happened. Useful things to include:

- the session's report (Report → Markdown) or a screenshot;
- the exact error text, if something failed;
- which AI account and model you used.

Especially:

1. Did the agent's verdicts match yours? Note any check it got wrong (a false pass is worse than a false fail).
2. Were the bugs it filed good enough to send to a developer as they are?
3. Where did you have to stop and set something up, or explain the same thing twice?
4. Did any secret show up where it shouldn't (transcript, report, logs, trace)? Report that at once.
5. What would make you use it on your next ticket instead of testing by hand?

Send feedback to the Jerry channel. If something broke, add the file from **Help → Save a Problem Report…**.

## Known limits in this build

- Unsigned builds; no auto-update yet. Install new builds by hand.
- Windows and Linux builds pass the automated tests on their CI runners but have had little hands-on use. Tell us what doesn't work there.
- Native desktop app testing is macOS only.
- Database entries are read-only (PostgreSQL, MySQL, SQLite); MySQL has had the least real use.
- Everything is stored on your computer; to share a project with your team, save it to a folder in a Git repository.
- Jira, GitHub and Linear filing has been tested against stand-ins, not live accounts yet. Tell us at once if filing or commenting fails.
