# Recipe Book

A responsive recipe browser built with plain HTML, CSS and JavaScript. It loads recipes from a public API, shows them as cards, and lets you move between pages with numbered buttons.

## Features

- Fetches recipes from an API and renders each one as a card (photo, name, cuisine line, description).
- Server-side pagination: only 6 recipes are requested per page using the `limit` and `offset` query parameters.
- 9 page buttons; the current page is highlighted and cannot be clicked again.
- **Like / Unlike** button on every card. The first click shows an alert, turns the button red and changes its label to "Unlike"; clicking again restores it.
- **View More / View Less** button on every card to expand and collapse it.
- Responsive layout for desktop and for mobile screens narrower than 600px.
- Loading and error messages while data is being fetched.

## Tech Stack

- HTML5
- CSS3 (Flexbox, media queries)
- Vanilla JavaScript (ES6+, `fetch`, `async/await`)

No frameworks, libraries or build tools are required.

## Project Structure

```
recipe-book/
├── index.html    # Page structure: header, cards container, page buttons, footer
├── styles.css    # Styling for desktop and mobile
├── script.js     # Fetching, rendering and interaction logic
└── README.md
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   cd recipe-book
   ```

2. Open `index.html` in any modern browser.

   Alternatively, serve the folder with a local server:

   ```bash
   python -m http.server 8000
   ```

   Then visit `http://localhost:8000`.

An internet connection is required because the recipes and images are loaded from the API.

## API

Recipes are fetched from:

```
https://dummydata.shop/recipes?type=prod
```

The app adds two query parameters to every request:

| Parameter | Meaning                                  |
| --------- | ---------------------------------------- |
| `limit`   | How many recipes to return (6)           |
| `offset`  | How many recipes to skip: `(page - 1) * 6` |

Example for page 2:

```
https://dummydata.shop/recipes?type=prod&limit=6&offset=6
```

The response contains a `recipes` array and a `total` count. Each recipe provides the fields used by the app: `id`, `name`, `image`, `cuisine`, `time`, `difficulty` and `description`.

## How It Works

### `script.js`

| Function / part         | Purpose                                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------------------- |
| `API_URL`, `LIMIT`      | The API address and the number of recipes per page.                                                       |
| `buildApiUrl(page)`     | Calculates the offset and returns the full request URL for a page.                                        |
| `makeEl(tag, props, text)` | Small helper that creates an element, assigns properties and sets its text safely with `textContent`. |
| `createCard(recipe)`    | Builds one recipe card and attaches the Like and View More behaviour.                                     |
| `loadRecipes(page)`     | Fetches one page of recipes, clears the old cards and renders the new ones. Handles errors with `try/catch`. |
| `updatePagination()`    | Highlights the current page button and disables it.                                                       |
| `init()`                | Selects the DOM elements, attaches the page button listeners and loads page 1.                            |

Notes on the implementation:

- **Request ordering.** Each call to `loadRecipes` gets an incrementing request number. If a newer request has started by the time an older response arrives, the older response is ignored. This prevents stale results from overwriting the current page when buttons are clicked quickly.
- **Safe rendering.** Text is inserted with `textContent` instead of `innerHTML`, so data from the API is never interpreted as HTML.
- **DOM readiness.** Elements are selected inside `init()`, which runs after the DOM is ready, so the script works regardless of where it is loaded.

### Element IDs

Every part of a card uses the recipe's own `id`. For the recipe with id `1`:

`card-1`, `image-1`, `name-1`, `meta-1`, `desc-1`, `like-1`, `view-1`

Page buttons use `page-1` to `page-9`.

### Responsive behaviour

| Screen                 | Layout                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| Desktop                | 400px wide cards with the photo on the left and text on the right, wrapped and centred in rows. |
| Mobile (under 600px)   | Single column; photo on top, description hidden until **View More** is clicked, buttons stacked. |

## Possible Improvements

- Generate the page buttons dynamically from the `total` value returned by the API.
- Remember liked recipes (for example with `localStorage`).
- Add keyboard focus styles and ARIA labels for better accessibility.

## Author

Yash Raj

## Flow Chart

The chart below shows what happens from the moment the page opens to the moment the user interacts with a card. GitHub renders it automatically.

```mermaid
flowchart TD
    A(["Page opens"]) --> B{"Is the DOM ready?"}
    B -- "No" --> C["Wait for DOMContentLoaded"]
    B -- "Yes" --> D["init()"]
    C --> D
    D --> E["Select #recipes, #status and the page buttons"]
    E --> F["Attach click listeners to page buttons"]
    F --> G["updatePagination(): highlight page 1"]
    G --> H["loadRecipes(page)"]
    H --> I["Show 'Loading recipes...'"]
    I --> J["buildApiUrl(): limit = 6, offset = (page - 1) x 6"]
    J --> K["fetch() recipes from the API"]
    K --> L{"Request successful?"}
    L -- "No" --> M["Show 'Failed to load recipes.'"]
    L -- "Yes" --> N{"Has a newer request started?"}
    N -- "Yes" --> O["Ignore this old response"]
    N -- "No" --> P["Clear old cards"]
    P --> Q["createCard() for each of the 6 recipes"]
    Q --> R["Cards shown and status message cleared"]
    R --> S{"User action"}

    S -- "Clicks a page number" --> T["Set currentPage and updatePagination()"]
    T --> H

    S -- "Clicks Like" --> U{"Is the label 'Like'?"}
    U -- "Yes" --> U1["Change to 'Unlike', turn red, show alert"]
    U -- "No" --> U2["Change back to 'Like' and green"]

    S -- "Clicks View More" --> V["Toggle the expanded card and switch label between View More and View Less"]
```
