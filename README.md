# Muhammad Zain Siddiqui — Portfolio

Live: https://mzainsaddiqui.github.io/Portfolio/

Personal portfolio for Muhammad Zain Siddiqui — BS Data Science student at Emerson University, Multan (CGPA 3.40/4.00, expected graduation 2028).

## Projects
9 projects in total, with a working React filter (All / Machine Learning / Web Development / Programming / In Progress):
- 4 Machine Learning — Iris Classification, Housing Price Prediction, Telco Customer Churn Prediction, Sentiment Analysis on Reviews
- 3 Web Development — CodeAlpha ASP.NET Core 8 Web APIs (Job Board Platform, Restaurant Management System, Event Registration System), with Entity Framework Core and Docker
- 1 Programming — Multiple Linear Regression in C#
- 1 In Progress — AutoML Predictive Analytics Platform

## Tech used
- HTML — `index.html`
- CSS — `css/style.css`
- JavaScript — `js/main.js`
- Bootstrap 5 — via CDN, for layout and responsive design
- React 18 — via CDN, `js/react-projects.js` renders the Projects section with a working filter (no build step, so GitHub Pages serves it directly)

## Structure
```
Portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js            # nav, skill bars, footer year
│   └── react-projects.js  # React Projects component + filter
└── README.md
```

## Run locally
Open `index.html` in a browser, or serve the folder with any static server. No build step is needed.

## How changes go live
Edit a file, commit it to the `main` branch, and GitHub Pages redeploys automatically from `main` / root.
