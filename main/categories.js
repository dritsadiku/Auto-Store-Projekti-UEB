import products from "../autostore-react/src/products.js";

const categoryGrid = document.querySelector("#categoryGrid");
const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#productSearch");
const resultsSummary = document.querySelector("#resultsSummary");
const emptyState = document.querySelector("#emptyState");
const allProductsButton = document.querySelector(".category-toolbar .category-chip");
const categoryNames = [...new Set(products.map((product) => product.category))];
const requestedCategory = new URLSearchParams(window.location.search).get("category") || "all";
let selectedCategory = categoryNames.includes(requestedCategory) ? requestedCategory : "all";

function createCategoryCard(name, index) {
    const categoryProducts = products.filter((product) => product.category === name);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";
    card.dataset.category = name;
    card.setAttribute("aria-pressed", "false");

    const image = document.createElement("img");
    image.src = categoryProducts[0].image;
    image.alt = "";
    image.loading = index > 3 ? "lazy" : "eager";

    const info = document.createElement("span");
    info.className = "category-info";

    const count = document.createElement("span");
    count.className = "category-count";
    count.textContent = `${categoryProducts.length} ${categoryProducts.length === 1 ? "PRODUCT" : "PRODUCTS"}`;

    const title = document.createElement("span");
    title.className = "category-card-title";
    title.textContent = name;

    const action = document.createElement("span");
    action.className = "category-link";
    action.textContent = "Explore Collection \u2192";

    info.append(count, title, action);
    card.append(image, info);
    return card;
}

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = product.price;

    info.append(category, title, price);
    card.append(image, info);
    return card;
}

function renderProducts() {
    const term = searchInput.value.trim().toLocaleLowerCase();
    const visibleProducts = products.filter((product) => {
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        const searchableText = `${product.name} ${product.category}`.toLocaleLowerCase();
        return matchesCategory && searchableText.includes(term);
    });

    productGrid.replaceChildren(...visibleProducts.map(createProductCard));
    emptyState.hidden = visibleProducts.length > 0;
    resultsSummary.textContent = selectedCategory === "all"
        ? `${visibleProducts.length} of ${products.length} products`
        : `${visibleProducts.length} ${visibleProducts.length === 1 ? "product" : "products"} in ${selectedCategory}`;
}

function selectCategory(category, updateUrl = true) {
    selectedCategory = category;

    categoryGrid.querySelectorAll("[data-category]").forEach((card) => {
        const isSelected = card.dataset.category === selectedCategory;
        card.classList.toggle("is-active", isSelected);
        card.setAttribute("aria-pressed", String(isSelected));
    });

    allProductsButton.setAttribute("aria-pressed", String(selectedCategory === "all"));
    allProductsButton.classList.toggle("is-active", selectedCategory === "all");

    if (updateUrl) {
        const url = new URL(window.location.href);
        if (selectedCategory === "all") {
            url.searchParams.delete("category");
        } else {
            url.searchParams.set("category", selectedCategory);
        }
        window.history.replaceState({}, "", url);
    }

    renderProducts();
}

categoryNames.forEach((name, index) => categoryGrid.append(createCategoryCard(name, index)));
categoryGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-category]");
    if (!card) return;
    selectCategory(card.dataset.category);
    document.querySelector("#categoryProducts").scrollIntoView({ behavior: "smooth", block: "start" });
});

allProductsButton.addEventListener("click", () => selectCategory("all"));
searchInput.addEventListener("input", renderProducts);
window.addEventListener("popstate", () => {
    const category = new URLSearchParams(window.location.search).get("category") || "all";
    selectCategory(categoryNames.includes(category) ? category : "all", false);
});

selectCategory(selectedCategory, false);
