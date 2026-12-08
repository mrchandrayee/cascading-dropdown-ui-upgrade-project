# Cascading Dropdown UI Upgrade

A runnable HTML, CSS and JavaScript recreation of the uploaded video titled
**“Cascading Dropdown UI Upgrade — HTML | CSS”**.

## Features

- Basic and premium cascading dropdown examples.
- Country → State → City dependency.
- Changing a parent selection resets its child selections.
- Child controls remain disabled until their parent has a value.
- Premium purple styling, icons, focus glow and animated chevron.
- Responsive layout for mobile and desktop.
- Small sample location dataset in `js/app.js`.

## Run locally

No build step or package installation is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

For a local development server, run from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
cascading-dropdown-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Dataset

The demo includes sample entries for India, USA, Canada and Australia. Add or edit
countries, states and cities in the `LOCATIONS` object in `js/app.js`.

## Source-video fidelity note

The video shows the UI and small HTML/CSS/JavaScript editor panels. The editor text
is not fully legible at the uploaded resolution, so this project is a functional
recreation based on the visible design and behavior—not a byte-for-byte extraction
of the creator's original source files. The visible UI labels and hierarchy have
been retained.
