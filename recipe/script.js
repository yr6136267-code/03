const API_URL = "https://dummydata.shop/recipes?type=prod";

const LIMIT = 6;
let currentPage = 1;
let requestCounter = 0;

let cardsContainer;
let statusText;
let pageButtons;

function buildApiUrl(page) {
    const offset = (page - 1) * LIMIT;
    const sep = API_URL.includes("?") ? "&" : "?";
    return `${API_URL}${sep}limit=${LIMIT}&offset=${offset}`;
}

function makeEl(tag, props = {}, text = "") {
    const el = document.createElement(tag);
    Object.assign(el, props);
    if (text !== "") el.textContent = text;
    return el;
}

function createCard(recipe) {
    const id = recipe.id;

    const card = makeEl("div", { className: "card", id: `card-${id}` });

    const img = makeEl("img", {
        id: `image-${id}`,
        src: recipe.image,
        alt: recipe.name
    });

    const content = makeEl("div", { className: "card-content" });

    const name = makeEl("h2", { id: `name-${id}` }, recipe.name);

    const meta = makeEl(
        "p",
        { className: "meta", id: `meta-${id}` },
        `${recipe.cuisine} · ${recipe.time} min · ${recipe.difficulty}`
    );

    const desc = makeEl(
        "p",
        { className: "description", id: `desc-${id}` },
        recipe.description
    );

    const buttons = makeEl("div", { className: "card-buttons" });
    const likeBtn = makeEl("button", { className: "like-btn", id: `like-${id}` }, "Like");
    const viewBtn = makeEl("button", { className: "view-btn", id: `view-${id}` }, "View More");

    likeBtn.addEventListener("click", () => {
        if (likeBtn.textContent === "Like") {
            likeBtn.textContent = "Unlike";
            likeBtn.classList.add("liked");
            alert("You liked this recipe!");
        } else {
            likeBtn.textContent = "Like";
            likeBtn.classList.remove("liked");
        }
    });

    viewBtn.addEventListener("click", () => {
        const open = card.classList.toggle("expanded");
        viewBtn.textContent = open ? "View Less" : "View More";
    });

    buttons.append(likeBtn, viewBtn);
    content.append(name, meta, desc, buttons);
    card.append(img, content);
    return card;
}

async function loadRecipes(page) {
    const myRequest = ++requestCounter;
    statusText.textContent = "Loading recipes...";

    try {
        const response = await fetch(buildApiUrl(page));
        if (!response.ok) throw new Error("Failed to load recipes.");

        const data = await response.json();
        if (myRequest !== requestCounter) return; // purana response ignore karo

        cardsContainer.innerHTML = "";
        (data.recipes || []).forEach(recipe => {
            cardsContainer.append(createCard(recipe));
        });
        statusText.textContent = "";
    } catch (error) {
        console.error(error);
        if (myRequest === requestCounter) {
            statusText.textContent = "Failed to load recipes.";
        }
    }
}

function updatePagination() {
    pageButtons.forEach(button => {
        const isCurrent = Number(button.textContent) === currentPage;
        button.classList.toggle("active", isCurrent);
        button.disabled = isCurrent;
    });
}

function init() {
    cardsContainer = document.querySelector("#recipes");
    statusText = document.querySelector("#status");
    pageButtons = document.querySelectorAll(".pagination button");

    pageButtons.forEach(button => {
        button.addEventListener("click", () => {
            const page = Number(button.textContent);
            if (page === currentPage) return;
            currentPage = page;
            updatePagination();
            loadRecipes(currentPage);
        });
    });

    updatePagination();
    loadRecipes(currentPage);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}