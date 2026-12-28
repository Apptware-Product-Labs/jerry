# Trying Jerry: a guide for QA

This is an early build (**1.0.0-alpha.27**). Please use it on real testing work and tell us what helped, what got in the way and what broke.

## Get the installer

Download the file for your computer from the release page (Releases, `v1.0.0-alpha.27`):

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

1. **Connect an AI account** in Settings → Providers. Sign in with Claude Code or Codex (Jerry opens the sign-in for you), or add an API key, or an agent CLI you already use.
2. **Start testing:** on the start screen, paste your app's address and say what to check, e.g. `staging.myapp.com check that a new user can sign up`. Jerry adds the app and opens a session in one step. Add more environments (local, staging…) later in the app's settings, and mark production ones: Jerry then refuses saved secrets there unless you allow them.
3. **Save test accounts in the Vault**: sign-ins, API keys, OAuth clients and test databases. The agent uses them without ever seeing the values. You can also skip this: the agent asks on a card when it needs an account.

Use test accounts and test data only. Don't point Jerry at production data you aren't allowed to use with an AI service: what the agent reads on the page goes to the AI provider you chose.

## Things to try

- **Test a ticket:** paste a ticket or connect Jira/Linear, then type `/qa` and the ticket key or text in a new session. The agent investigates, proposes a plan for your OK, runs it and records checks and bugs.
- **Explore a flow:** "Sign in as a customer, buy the cheapest item and check the receipt". Watch the live view, and use **Take control** to step in.
- **Quality:** `/a11y`, `/visual`, `/perf`, `/security`, `/ai` on any page.
- **Make a Playwright test:** after a session, **Make a Playwright test** turns its steps into a Playwright test Jerry runs to prove it. A failed run keeps a trace you can open.
- **Regression:** when a session ends, **Save as a suite** keeps its checks as test cases in a suite (a named set you run together). Rerun the suite in one click, in parallel, after the next change.
- **Report:** **Report** exports a QA execution report (PDF, HTML or Markdown) with evidence and the environment.

New in alpha.27:

- **Jerry asks before leaving your app's sites:** when a link, a form or the agent itself is about to open another site, you see the full address and choose **Allow for this session**, **Always for this app** or **Decline**. If your app signs in or takes payment on another site, choose **Always for this app** once, or list the site in the app's settings under **Other sites Jerry may open**. Suites that run at the same time ask once for all their tests.
- **See how the whole team's testing goes:** the new **Team** page shows the pass rate, each suite's last run, tests that keep changing their result, open bugs and who tested. It needs the app saved to a folder in your team's Git repository.
- **Your results are shared only if you say so:** choose **Share my results**, with or without your name, and see an example of the file first. Screenshots, page content, titles, addresses and logins are never in it. **Send** and **Get latest** use your own Git.

New in alpha.26:

- **A second opinion on every verdict:** after a session, a fresh AI looks only at the requirement and the evidence. If it disagrees with a pass, the check waits under **Checks** for you to choose **It passed** or **It failed**. It uses some of your account's tokens; switch it off, or pick another account for it, under **Settings → Second opinion**.
- **Tests proven to catch the bug:** when a Playwright test passes, choose **Prove it**. Jerry runs it again with one thing broken at a time, such as a button that does nothing or a save the server refuses, and shows which breaks the test notices. Each run repeats the test's steps, so use a test environment; Jerry refuses on production. In the list, a kept test says **proven** or **can miss a bug**.
- **Jerry tries things together:** before he passes something, he checks it with what could break it, such as searching for an item after renaming it, or looking at a page as another person. The check's notes say what he tried, or **Checked by itself only.** Sessions take a little longer.
- **Fixed:** Jerry no longer waits forever for a page that never finishes loading or never answers.

New in alpha.25:

**If your team shares tests through a folder, update everyone at the same time.** Older versions drop the new parts of a ticket template when they save the folder.

- **Your own ticket format:** under **Templates → Tickets → Use your own format**, give Jerry a `SKILL.md`, a template or a comment you wrote. He reads it as text, runs nothing in it, and drafts a template for you to review.
- **Screenshots where you want them:** pick which ones go on the ticket. Each goes with its check, in a table cell if your format has one.
- **One comment per ticket:** after a retest, **Report → Comment on …** updates the earlier comment and keeps the earlier result as a line. You can still add a new comment.
- **Database checks on the ticket:** with a test database under **Test data**, Jerry looks up what the app saved and compares it himself. A check the database contradicts can't pass.

New in alpha.24:

**If your team shares tests through a folder, update everyone at the same time.** Older versions remove saved Playwright tests from the shared folder.

- **Jerry asks more often, on purpose:** in every mode, he now asks before running a command, changing a file, opening a file outside your app's folders or fetching another website. In a parallel run, where nobody is watching, he refuses instead. This is for Claude sessions. Codex can't change files, but it can still read them without asking.
- **Tokens stay out of shared folders:** if a GitHub, Jira, Linear, GitLab, Figma or similar token is typed into a test, Jerry won't write that file and tells you why. Save it under **Test data** and use its name.
- **Saved Playwright tests reach your teammates:** before, they were lost on the way. The first time, you see a teammate's code and allow it before it runs on your computer.
- **Changed addresses need your OK:** when the shared folder adds or changes an environment, Jerry won't use saved logins there until you confirm the address in **App settings**.
- **PostgreSQL over TLS checks the server's certificate:** if your test database uses its own certificate, tick **Accept a certificate that can't be verified** on its entry.
- **Newer AI:** the latest Claude Code and Codex, with Opus 5.6 and Sonnet 5.6 in the model menu. The first session downloads the new version once.

New in alpha.23:

- **The message box empties after you send:** before, your message stayed in the box after it was sent.
- **Easier to read:** long bug titles stay inside their card, and text in _italics_ shows correctly in test plans.

New in alpha.22:

- **Copy a review into a ticket:** **Report → Copy review for a ticket…** gives you the test result, or the questions and assumptions on a rough ticket, ready to paste in Jira, GitHub, GitLab or Linear. No token or connection needed.
- **GitLab tickets:** connect gitlab.com or your own GitLab server under **Connections**. Jerry reads issues and merge requests, files bugs with their screenshots, and comments on tickets.
- **Sign in instead of pasting a token:** for Linear and GitLab, choose **Sign in** when you connect. Until Jerry has its own application there, someone on your team registers one first and shares its Application ID; the form shows how. A token still works.

New in alpha.21:

- **Tickets with little in them:** when a ticket is just a feature name, Jerry looks for the feature in the app's code and asks you only what's still open. If no code is connected, a card in the session lets you choose the folders (the web app and its API together), or say not to ask. They are folders already on your computer, from GitHub, GitLab or anywhere else. What Jerry concludes from code is listed as assumed in the plan, for you to confirm.
- **See and free space:** **Settings → Storage** shows what recordings, screenshots and logs take. Delete old recordings by age or one session at a time, or let Jerry do it after 7, 30 or 90 days (off unless you turn it on). Results, bugs and screenshots stay, and open bugs keep their video clip.
- **Fixed:** deleting a session or app now removes its screenshots and other files too.
- **Fixed:** saving an app's settings no longer drops its shared folder, performance budgets or accessibility level.

New in alpha.20:

- **A calmer look:** Jerry starts in the light theme, and the default dark theme is now **Graphite**, a neutral grey in place of navy. Jerry Night is still in **Settings → Appearance**, next to **Match system** if you want Jerry to follow your computer. If you picked a theme yourself, you keep it.
- **Easier to read:** one clear font (Inter) on every system, larger small text, and stronger greys in every theme.

New in alpha.19:

- **Use API values in UI cases:** a UI test case can use a value an API test in the same suite saved: create an order through the API, then have the agent open `{{orderId}}` in the browser and check it. Jerry sends those API tests first, and a case whose value wasn't saved is marked blocked instead of running without it. Tokens and sessions stay hidden: the agent only sees `{{name}}`, and Jerry puts the value in, on the run's own environment only.

New in alpha.18:

- **Pass values between API tests:** an API test can save a value from its answer (a token after signing in, the id of an order it created, a session cookie) under **Save from the response**, and the tests after it use it as `{{name}}`. Jerry runs each test after the ones whose values it needs, and tests sharing a session one after another. Tokens, sessions and cookies are hidden everywhere and never reach the AI. It works when you run the suite, in **Send now**, in load tests (each virtual user signs in for itself), in `jerry-run` and in the Playwright export.

New in alpha.17:

- **Load test a whole suite:** a suite with API tests has a **Load test** button. Each virtual user sends the suite's API tests in order (sign in, browse, add to cart…) and starts again, and the results show figures for each request and how many times users got through the whole flow. UI test cases are left out.
- **A pause between requests:** set how long each user waits after an answer, like a person reading the page, so 50 users behave like 50 people rather than 50 scripts.
- **Compared with the last run:** a finished load test shows requests per second, p50, p95, p99 and errors next to the previous run of the same request or suite. Worse is red, better green, small changes grey.
- **Kept with the suite:** a suite's load settings and environment are remembered for next time and saved in its `.veriq` file, so the team shares them through Git.
- **Load tests in CI:** `jerry-run --load` runs a suite's load test from the saved folder, prints figures for each request and whether each limit held, and exits 1 when one doesn't (`--junit` writes one test per limit). Settings can be changed with `--users`, `--duration`, `--pause`, `--p95` and others. Never against production.

New in alpha.16:

- **A tidier sidebar:** Overview first, then **Test** (Tests & suites, API), **Results** (Bugs, Runs, Quality) and **Setup** (Test data, Connections, Templates), with Settings last. History is now **Runs**; the vault and files sit together under **Test data**; Usage and Your week are tabs in **Settings**.
- **An API page:** your app's API tests in one list, with an editor that sends a request straight away. **Paste cURL** turns a command from your browser's dev tools into a request; an address on one of your app's environments becomes `{{baseUrl}}`, so the test runs on every environment. Passwords, tokens, cookies and keys are left out, with a note to save them in the vault. **Save as test**, **Add to suite**, and **Import OpenAPI or Postman** for one test per endpoint.
- **Load testing:** open a request on the API page and choose **Load test**. Set how many virtual users (up to 200), for how long and how fast they join, and when it passes (for example p95 under 500 ms, errors at most 1%). Watch requests per second, latency and errors live; results are kept on **Quality → Load**. It only runs against your app's own environments, never one marked production.
- **First steps:** a short checklist in the sidebar (run a test, save a test case, run a suite, connect Jira or Linear). Each step opens where it happens; hide it any time.
- **Fixes:** the header value box in the request editor is full width again; the **Save as a suite** card lines up with the message box.

New in alpha.15:

- **Start testing straight away:** the start screen is one box. Paste your app's address and say what to check (`staging.myapp.com check the sign-up`); Jerry adds the app and opens a session. No setup first.
- **Plainer words:** projects are now **apps**, collections are **suites**, and the modes are **Plan first**, **Check with me** and **On its own**.
- **Suites explained, and one click to make one:** Test cases says what a suite is and how to make one. After a session, **Save as a suite** keeps its checks as test cases in a suite you can rerun in one click.
- **Commands:** type `/` to see the six everyday commands first; the rest are under More.
- **Provider updates:** Settings → Providers shows each AI tool's version and an **Update** button when a newer one is out. Jerry's own Claude Code and Codex can move to the newest release and back to the tested one.
- **Fixes:** a thin line instead of a wide band when you resize the live panel; menu text no longer cut off.

New in alpha.14:

- **Cursor limits on the Usage page:** with Cursor connected, Usage → Limits shows what's left of your Cursor plan this billing month: overall, Cursor's own models and other models, with the reset date. Jerry reads it with the sign-in you already have.
- **More agents in Cost and Tokens:** agent CLIs that report their tokens or cost now count there too. Cursor doesn't report them yet, so its use shows under Limits.

New in alpha.13:

- **Cursor connects like Claude:** if you have Cursor, it shows under Settings → Providers → Add provider → Found on this Mac. One click installs Cursor's agent CLI if it's missing and opens the Cursor sign-in in your browser. Then pick Cursor in the model menu and run a session; Jerry's QA tools run without extra prompts.
- **Menus above the live browser:** the ⋯ and viewport menus in the live panel no longer open behind the page.
- **The real Cursor icon**, readable in dark mode.

New in alpha.12:

- **Usage:** a new page in the sidebar shows what each Claude and Codex sign-in has left (session, weekly and monthly limits, with the time until each resets and whether you're using it faster than the window allows), and what Jerry's sessions cost and used, by day, account, app and model.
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

- **Share an app's tests through Git:** app menu → **Save to folder…** (your app's repository, say). Test cases, suites, environments and templates become plain files with no secrets; while linked, edits flow both ways, and the project menu commits, pulls, pushes and switches branches, with the changes described in words.
- **Run suites in CI without the AI:** `jerry-run` runs a suite's API tests and the cases with a kept Playwright test, headless, with JUnit output.
- **Something went wrong?** Help → Save a Problem Report… writes a file with your version, system and recent errors (no secrets). Send it to us with what you were doing.
- **Ticket templates:** Templates → Tickets. Bugs you file and the QA review you post on a ticket read like a GitHub, Jira or Linear issue; customise the headings and sections, and pick a template in the File ticket and comment dialogs.
- **Copy on AI replies:** a Copy button under each reply copies it as Markdown.

New in alpha.4, from your feedback:

- **Vault values per environment:** one entry holds its username, password or key for each environment; Jerry picks the right one for the page or run.
- **Several users in one session:** "the admin approves what the customer ordered". The agent opens a private browser per user, and the live view has a tab per user.
- **Suites:** drag cases onto a suite, reorder them, use folders, and export a suite as Markdown, CSV, Excel or a Playwright spec.
- **Report templates:** Report templates in the sidebar. Give the agent a report your team already uses and it drafts a template for you to review; exports can include video clips of the steps before each bug.
- **Editable tickets:** filing a bug opens the ticket as it will be filed, to edit and choose attachments (video for Jira and Linear). After testing a ticket, Report → "Comment on KEY…" posts a QA comment with proof.
- **API tests:** the **API** page (paste a cURL, or import OpenAPI, Swagger or Postman), or Report → "Save API calls as tests" in a session. Jerry runs them itself, many at once, with no AI.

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
- Everything is stored on your computer; to share an app's tests with your team, save it to a folder in a Git repository.
- Jira, GitHub, GitLab and Linear filing has been tested against stand-ins, not live accounts yet. Tell us at once if filing or commenting fails.
