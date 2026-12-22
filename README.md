# TwoToShip AI

**Who can approve this release? Could it reach production without a second reviewer?**

TwoToShip AI is an interactive prototype for reviewing software releases. It puts a team's release rules next to the permissions and checks in its delivery pipeline. Follow a release from a code change to production, inspect who can act at each step, and see where the settings disagree with the rules.

**[Open the interactive demo](https://twotoship.netlify.app/dashboard-prototype?app=All%20projects)** · [Watch the one-minute walkthrough](https://twotoship.netlify.app/#demo) · [Project overview](https://twotoship.netlify.app/)

## Try a release review

| Scenario | What to look for |
| --- | --- |
| [Customer portal](https://twotoship.netlify.app/dashboard-prototype?app=Customer%20portal) · Azure Pipelines | The build passed 48 hours ago. Open the pending approval and check the access map to find who else can sign off. |
| [Online store](https://twotoship.netlify.app/dashboard-prototype?app=Online%20store) · GitHub Actions and AWS Lambda | A rollback can reach production without the agreed second review. Open **Review AI fix** to compare the current and proposed approval settings. |
| [Company website](https://twotoship.netlify.app/dashboard-prototype?app=Company%20website) · GitHub Actions and Vercel | A required link check was restored. Trace the change that keeps broken links from reaching the live site. |

## How the prototype works

The dashboard runs in the browser with fictional projects, people and release histories. The example findings and AI recommendations are scripted. The demo makes no model calls, requests no credentials and changes no external settings. Simulated fixes last for the browser session.

- [Release scenarios](release-samples.js) define each project's workflow and the team's agreements.
- [Workspace](release-workspace.js) connects people and permissions to the steps in each workflow.
- [Release details](release-details.js) show example configuration excerpts, approval records and changes over time.
- [Fix preview](release-fixes.js) displays proposed settings and records the simulated result in session storage.

## Run locally

From the repository root, serve the static HTML, CSS and JavaScript with Python 3. No package installation or build step is required.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/) and select **Demo**, or go straight to [all projects](http://127.0.0.1:8000/dashboard-prototype.html?app=All%20projects).

## Credits

[Service logos](logos/SOURCES.md) · [Interface icons](icons/LICENSE) · [IBM Plex Mono](fonts/OFL.txt)
