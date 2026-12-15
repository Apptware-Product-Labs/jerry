# Veriq pilot: what to test and how

Thank you for piloting Veriq. For the next two weeks, please use it on **your own web app**, on real tickets, next to the way you test today. We want to know where it saves you time, where it gets things wrong, and what stops you from using it every day.

Install and set up first: see the [download page](README.md) and the [getting-started guide](GUIDE.md) (about 15 minutes in all).

## Before you start: a checklist

- [ ] **A test environment** of your app (staging, QA or local) that you're allowed to test. Not production.
- [ ] **Test accounts** for it: at least one normal user, and an admin if your app has one.
- [ ] **2–3 real tickets** that are ready for QA, with acceptance criteria. Small to medium ones are best to start.
- [ ] **A test project in your tracker** (Jira, Linear or GitHub) where filing a test bug is harmless. Veriq never files anything without you clicking **File**, but use a sandbox project for the first tries anyway.
- [ ] **An AI account**: a Claude or ChatGPT subscription, or an API key.

**Ground rules**
- Use test data only. What the agent reads on screen goes to the AI provider you picked.
- Keep the session in **Supervised** mode (the default). The agent asks before risky actions like placing orders, deleting or sending email. Read those cards before you allow them.
- Passwords and keys go in the **Vault**, never in the chat. The agent uses them without ever seeing the values.

## The missions

Do them roughly in this order. Each takes 15–45 minutes. After each one, note the answers to its **Tell us** questions; a few words each is enough.

### 1. Set up your project (15 min)

1. **+ next to Projects:** create a project for your app, with the URL of each environment (for example Local, Staging). Tick **production** on any production URL; Veriq then refuses saved secrets there.
2. **Vault → Add credential:** add your test accounts (sign-in, API key or OAuth client), each for the environments it works on.
3. **Connections:** connect your tracker (Jira, Linear or GitHub), pointed at the sandbox project.

**Tell us:** Was anything unclear? Did any connection fail, and what did it say?

### 2. Verify a real ticket (30–45 min)

![A session: the agent's findings on the left, checks with evidence on the right](images/01-session-checks.png)

1. **New test session**, then type `/qa` and the ticket key (for example `/qa SHOP-12`), a link, or paste the ticket text.
2. The agent reads the ticket (and the linked pull request or design, if it can reach them), may ask you a question or two, and proposes a **test plan**. Read it: add what's missing, remove what's not needed, then approve.
3. Watch it work in the **Live** tab. **Take control** if you want to step in, and hand back when you're done.
4. When it finishes, open **Checks**: each check is passed, failed or blocked, with screenshots.

**Do the same ticket by hand** (or compare with how you tested it before).

**Tell us:**
- Did its verdicts match yours? List any check it got wrong. **A false pass (it said OK but it's broken) is the most important thing to report.**
- What did it test that you wouldn't have? What did it miss?
- How long did it take compared with testing by hand?

### 3. Hunt for bugs in one area (30 min)

![Every session can be replayed step by step](images/02-replay.png)

1. New session: `/explore` plus the area, for example `/explore checkout`, or describe a flow in plain words: "Sign in as a customer, buy the cheapest item and check the receipt."
2. Afterwards, open **Replay** to watch what it did, and **Bugs** for what it found.

Also try `/forms` on a page with a form, and `/responsive` on a key page.

**Tell us:** Were the bugs real? Were any duplicates or noise? Did it get stuck anywhere, and where?

### 4. File a bug and post a QA review (20 min)

![Bugs are kept per project, with steps to reproduce and evidence](images/03-bugs.png)

1. Open a bug it found (Bugs in the sidebar, or the session's **Bugs** tab) and click **File ticket**. You see the ticket exactly as it will be filed: edit the text, pick the attachments, then **File** it to your sandbox project.
2. After testing a ticket (mission 2), use **Report → Comment on KEY…** to post a QA review with the evidence on that ticket. Use a sandbox ticket for this the first time.
3. Optional: **Templates → Tickets** to change how tickets read, for example to match your team's bug template.

![Ticket templates in the shape of a GitHub, Jira or Linear issue, with a live preview](images/05-ticket-template.png)

**Tell us:** Would you send this ticket to a developer as it is? What did you have to change? Did the screenshots and video arrive in the tracker?

### 5. Save tests and run them again (30 min)

![Saved test cases in collections, ready to run again](images/04-test-cases.png)

1. After a session, save useful checks as **test cases** (the agent offers; you can also ask it).
2. **Test cases:** drag cases into a collection (for example "Smoke"), then **Run** it. Runs go several at a time and keep their results.
3. **Automate** (top right of a session) turns the session's steps into a Playwright test and runs it to prove it works. Those tests then run again **without the AI**.
4. Optional: **Test cases → Import API tests** with your OpenAPI, Swagger or Postman file.

**Tell us:** Did the saved tests run reliably a second time? Did any fail for no good reason (a flaky test)? Would you trust these in your regression suite?

### 6. Quality checks (20 min)

Run each on one important page: `/a11y` (accessibility), `/perf` (speed), `/security` (headers, cookies, access between users) and, if your app has AI features, `/ai`.

**Tell us:** Was anything it reported wrong or not useful? Anything you'll actually fix?

### 7. The report (10 min)

**Report** exports a QA execution report as PDF, HTML or Markdown, with evidence and the environment. Export one for mission 2's ticket.

**Tell us:** Could you send this report to your lead or client as it is? What's missing?

### Optional, for teams

- **Share a project:** project menu → **Save to folder…**, in your app's Git repository. Test cases, collections and templates become files your team can pull; secrets never go in them.
- **Run in CI:** `veriq-run` runs a collection's API tests and Playwright tests in your pipeline, without the AI. Ask us for the setup.
- **Several users at once:** "The admin approves what the customer ordered". The agent opens a separate browser for each user.

## Commands you can type

| Command | What it does |
|---|---|
| `/qa <ticket>` | Investigate a ticket, PR or page, plan the testing for your OK, then test it |
| `/verify <ticket>` | Check a ticket's acceptance criteria directly |
| `/smoke` | A fast check of the critical paths |
| `/explore [area]` | Hunt for bugs in an area |
| `/bug <what you saw>` | Reproduce and file a bug you describe |
| `/forms`, `/responsive` | Stress forms; check layouts on phone, tablet and desktop |
| `/a11y`, `/perf`, `/security`, `/ai`, `/visual` | Accessibility, speed, security, AI features, visual changes |
| `/design <Figma link>` | Compare the app with its Figma design |
| `/regress [collection]` | Run a saved collection |
| `/map` | Map the app and draft a test plan |
| `/report` | Summarize the session as a QA report |

You don't need commands: describing what to test in plain words works too.

## Sending feedback

- **After each mission:** the **Tell us** answers, plus a screenshot or the session's report (Report → Markdown) when it helps.
- **When something breaks:** Help → **Save a Problem Report…** writes a file with your version, system and recent errors (secrets removed). Send it with what you were doing.
- **At once, please:** any password or key that appears where it shouldn't (chat, report, logs, ticket), and any action the agent took without asking that it should have asked about.
- **At the end of the pilot:**
  1. Which mission saved you the most time? Which was a waste of time?
  2. On a scale of 1–10, how likely are you to keep using Veriq on real tickets? Why?
  3. What's the one thing that would make you use it every day?
  4. What would stop your team from adopting it (security, cost, setup, trust in the results…)?

Send everything to your contact at Apptware.
