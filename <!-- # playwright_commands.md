<!-- # playwright_commands.sh
# -------------------------------------------------------------
# PLAYWRIGHT COMMANDS YOU SHOULD KNOW (copy to terminal)
# -------------------------------------------------------------

# 0) Create a new project (if you haven’t)
npm init -y
npm i -D @playwright/test
npx playwright install

# Optional: scaffold sample tests/config
npx playwright test --init

# 1) Run tests
npx playwright test                  # run all tests
npx playwright test tests/task1.spec.js
npx playwright test -g "Midterm task 1"    # by title (grep)
npx playwright test --headed               # with browser UI
npx playwright test --project=chromium     # specific browser
npx playwright test --project=firefox
npx playwright test --project=webkit

# 2) Debug & Inspect
npx playwright test --debug                # Inspector/step-through
npx playwright test --headed --slow-mo=500 # slow motion

# 3) Reports & Snapshots
npx playwright show-report                 # open last HTML report
npx playwright test --update-snapshots     # update screenshots/snapshots

# 4) Re-run failed, filter etc.
npx playwright test --last-failed
npx playwright test --grep "@smoke"        # by tag if you use test.describe.configure({ annotations })

# 5) Codegen (record selectors & steps)
npx playwright codegen https://www.google.com
# If local HTML:
#   npx http-server .     # serve current folder -> http://localhost:8080
#   npx playwright codegen http://localhost:8080/midterm-practice.html

# 6) Useful npm scripts (add these to package.json "scripts")
# "scripts": {
#   "test": "playwright test",
#   "test:ui": "playwright test --ui",
#   "debug": "playwright test --debug",
#   "report": "playwright show-report",
#   "codegen": "playwright codegen http://localhost:8080/midterm-practice.html"
# } -->


# playwright_commands.sh
# -------------------------------------------------------------
# PLAYWRIGHT COMMANDS YOU SHOULD KNOW (copy to terminal)
# -------------------------------------------------------------

# 0) Create a new project (if you haven’t)
npm init -y
npm i -D @playwright/test
npx playwright install

# Optional: scaffold sample tests/config
npx playwright test --init

# 1) Run tests
npx playwright test                  # run all tests
npx playwright test tests/task1.spec.js
npx playwright test -g "Midterm task 1"    # by title (grep)
npx playwright test --headed               # with browser UI
npx playwright test --project=chromium     # specific browser
npx playwright test --project=firefox
npx playwright test --project=webkit

# 2) Debug & Inspect
npx playwright test --debug                # Inspector/step-through
npx playwright test --headed --slow-mo=500 # slow motion

# 3) Reports & Snapshots
npx playwright show-report                 # open last HTML report
npx playwright test --update-snapshots     # update screenshots/snapshots

# 4) Re-run failed, filter etc.
npx playwright test --last-failed
npx playwright test --grep "@smoke"        # by tag if you use test.describe.configure({ annotations })

# 5) Codegen (record selectors & steps)
npx playwright codegen https://www.google.com
# If local HTML:
#   npx http-server .     # serve current folder -> http://localhost:8080
#   npx playwright codegen http://localhost:8080/midterm-practice.html

# 6) Useful npm scripts (add these to package.json "scripts")
# "scripts": {
#   "test": "playwright test",
#   "test:ui": "playwright test --ui",
#   "debug": "playwright test --debug",
#   "report": "playwright show-report",
#   "codegen": "playwright codegen http://localhost:8080/midterm-practice.html"
# }