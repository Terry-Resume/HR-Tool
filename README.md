# People

**Live: [terry-resume.github.io/HR-Tool](https://terry-resume.github.io/HR-Tool/)**

People operations for a small studio: roster, org chart, hiring, onboarding, agreements and a California compliance checklist.

Built with React and Vite. All people, games and numbers are fictional.

## The problem

A 39-person revenue-share studio still has to hire, onboard, collect signed agreements and stay inside California rules, usually from a spreadsheet and an inbox.

## Who it's for

The founder, who handles people operations alongside everything else.

## Key product decisions

- **One flow from hire to onboarded.** Moving a candidate to Hired adds them to the roster as onboarding, to their game in Projects and to the Calendar guest list.
- **Compliance is a checklist with due dates**, not a wall of legal text.
- **Agreements are clearly samples.** The Signing page says the wording is for the demo and is not a real contract.

## What I left out

- Payroll and benefits. A revenue-share studio has little payroll, and those tools exist.
- Real e-signatures. Signing here is a demo flow without identity checks.

## How I'd measure it

- Days from Hired to a signed agreement and a first ticket in Projects.
- Compliance items overdue.
- Open roles with no candidate in the last 14 days.

## What it shares

- Open roles are listed in Job search, and applications arrive back here
- Hiring someone adds them to their game in Projects and to the Calendar guest list
- Signed agreements are filed in Documents

Agreements use sample wording and are not real contracts.

## How the apps share data

This is one of twelve apps for Lantern Row Games, a fictional studio. They are all published under one address, so they share storage in the visitor’s browser. `studio/` answers `fetch('/api/…')` calls from that storage and tells every open tab when something changes. There is no server and no sign-in. Each visitor has their own copy of the data, and “Reset sample data” in the app menu restores the original.

Every repository carries the same `studio/` folder, so a change to it needs copying to the other eleven.

The twelve apps, with the repository each one lives in:

| App | Repository | What it does |
| --- | --- | --- |
| [Projects](https://terry-resume.github.io/PM-Tool/) | `PM-Tool` | Roadmap, Gantt, sprints, burndown and project health |
| [Calendar](https://terry-resume.github.io/Calendar-Scheduler/) | `Calendar-Scheduler` | Meetings, availability and time-zone-aware booking |
| [Documents](https://terry-resume.github.io/Document-Repo/) | `Document-Repo` | Design docs, policies and templates with a naming rule |
| **People** (this app) | `HR-Tool` | Roster, hiring, onboarding, agreements and compliance |
| [Assistant](https://terry-resume.github.io/Executive-Assistant/) | `Executive-Assistant` | Action items, and follow-ups pulled from meeting notes |
| [Job search](https://terry-resume.github.io/Job-Agent/) | `Job-Agent` | The candidate side of hiring: openings scored against a profile |
| [Video](https://terry-resume.github.io/Video-Editor/) | `Video-Editor` | Edit plans, clips and captions from a transcript |
| [Social](https://terry-resume.github.io/Social-Media-Dash/) | `Social-Media-Dash` | Content pipeline, schedule and reach |
| [Finance](https://terry-resume.github.io/burnrate-finance/) | `burnrate-finance` | Burn, runway, budget against actual, and what-if runway |
| [Analytics](https://terry-resume.github.io/prism-analytics/) | `prism-analytics` | Self-serve charts and reports |
| [AI quality](https://terry-resume.github.io/PRD/) | `PRD` | Tests and a ship gate for AI features |
| [Legal](https://terry-resume.github.io/Legal-Agent/) | `Legal-Agent` | A wording checklist for studio agreements |

Open any app and choose **How these apps connect** in the top bar for a three-step tour.

## Run it

```bash
npm install
npm run dev
npm run build
```

Run on its own, an app works with its own copy of the sample data. Pushing to `main` publishes the site through GitHub Actions.
