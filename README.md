# SecureOS Lab — Group 19

An interactive, responsive educational simulator for **OS Security and Password Management**. Built for Operating Systems Assignment 5 using plain HTML, CSS and JavaScript. It is designed for GitHub Pages and requires no build step, server, API key or database.

## Live demo features

- **Password strength analyser:** evaluates sample input against four visible criteria (12+ characters, upper/lowercase, number and symbol).
- **Simulated login:** checks a fixed classroom demo account.
- **MFA flow:** requires a second, six-digit demonstration code after the password check.
- **Account lockout:** blocks further login attempts after three consecutive incorrect passwords; reset starts a fresh demonstration.
- **Security guide:** explains password strength, authentication, MFA and lockout.
- Responsive dark dashboard layout with sidebar navigation and interactive status feedback.

## Demo credentials

Use only these public sample values for the classroom demonstration:

| Field | Demo value |
|---|---|
| Username | `student` |
| Password | `Secure@123` |
| MFA code | `246810` |

## Important security note

This is **not real authentication**. It does not connect to a server, transmit credentials, create accounts, store passwords, or provide production security. The password analyser and login fields are educational demonstrations. Do not enter a real or reused password. The sample credentials and MFA code are visible in the source code by design.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser, or use the VS Code **Live Server** extension.
3. No installation or dependency setup is required.

## Deploy with GitHub Pages

1. Create a **public** GitHub repository, for example `group19-os-security-simulator`.
2. Upload `index.html`, `styles.css`, `app.js` and this `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for the Pages deployment to finish. The live URL will be shown on the Pages settings screen and usually follows this pattern:
   `https://YOUR-GITHUB-USERNAME.github.io/group19-os-security-simulator/`

## Test cases

| Test | Input / action | Expected result |
|---|---|---|
| Strength 1 | `abc` | Weak rating; only applicable criteria pass |
| Strength 2 | `Secure@123456` | Strong rating; all four criteria pass |
| Login success | `student` / `Secure@123` | Password accepted; MFA panel appears |
| MFA success | `246810` after valid login | Access granted message appears |
| Wrong password | Enter an incorrect password three times | Login is locked; further attempts disabled |
| Reset | Click **Reset authentication demo** | Attempts and fields reset; login becomes available |
| Invalid MFA | Enter a wrong six-digit code | Verification is rejected; user can retry |

## Team contributions

Add the actual names and contributions of all group members before final submission. Suggested contribution areas:

- UI layout, responsive styling and navigation
- Password-strength criteria and feedback logic
- Simulated login, MFA and lockout state handling
- Testing, documentation and GitHub Pages deployment

## Technologies

- HTML5
- CSS3 (responsive layout, transitions and visual states)
- Vanilla JavaScript (client-side educational simulation)
- GitHub Pages (static hosting)

## Assignment mapping

| Assignment requirement | Implemented in |
|---|---|
| Password-strength feedback | Password strength analyser |
| Simulated login | Demo credentials and login verification |
| MFA flow | Six-digit second-factor demonstration |
| Lockout demonstration | Three-failure lockout and reset |
| Security guidance | Security concepts section |

---

**Group:** 19  
**Project:** OS Security and Password Management Simulator  
**Course:** Operating Systems — Assignment 5
