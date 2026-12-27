(function () {
    const groups = [
        { id: "wheels-tires", title: "Wheels & Tires", categories: ["Wheels & Tires"], imageCategory: "Wheels & Tires", icon: "wheel" },
        { id: "interior", title: "Interior Accessories", categories: ["Interior Accessories"], imageCategory: "Interior Accessories", icon: "seat" },
        { id: "accessories", title: "Car Accessories", categories: ["Car Accessories"], imageCategory: "Car Accessories", icon: "car" },
        { id: "care", title: "Car Care", categories: ["Car Care"], imageCategory: "Car Care", icon: "care" },
        { id: "performance-engine", title: "Performance & Engine Parts", categories: ["Performance Parts", "Engine Parts"], imageCategory: "Performance Parts", icon: "engine" },
        { id: "electrical-electronics", title: "Electrical & Electronics", categories: ["Electrical Parts", "Car Electronics"], imageCategory: "Electrical Parts", icon: "electronics" },
        { id: "car-parts", title: "Car Parts", categories: ["Car Parts"], imageCategory: "Car Parts", icon: "parts" },
        { id: "travel-tools", title: "Travel & Tools", categories: ["Travel Accessories", "Car Tools"], imageCategory: "Travel Accessories", icon: "travel" },
    ];

    const iconMarkup = {
        wheel: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="6"/><path d="M24 7v11m0 12v11M7 24h11m12 0h11M12 12l8 8m8 8 8 8m0-24-8 8m-8 8-8 8"/>',
        seat: '<path d="M16 9v14a5 5 0 0 0 5 5h11l3 7H15a5 5 0 0 1-5-5V20a4 4 0 0 1 4-4h2M20 28l-4 7M11 23h10"/>',
        car: '<path d="m7 25 3-9a4 4 0 0 1 4-3h16a4 4 0 0 1 4 3l3 9v10h-4v-4H11v4H7V25Z"/><path d="M10 25h28M14 29h.01M34 29h.01M15 13l2 12m16-12-2 12"/>',
        care: '<path d="m24 5 3.5 11.5L39 20l-11.5 3.5L24 35l-3.5-11.5L9 20l11.5-3.5L24 5Z"/><path d="m37 30 1.7 4.3L43 36l-4.3 1.7L37 42l-1.7-4.3L31 36l4.3-1.7L37 30ZM10 5l1.3 3.7L15 10l-3.7 1.3L10 15l-1.3-3.7L5 10l3.7-1.3L10 5Z"/>',
        engine: '<path d="M9 18h6l4-5h8l4 5h4v17H9z"/><path d="M15 18v-5m12 5v-5M5 23h4m26 3h4v5h-4M15 35v4m14-4v4M17 25h11v7H17z"/>',
        electronics: '<path d="m27 5-15 21h11l-2 13 15-22H25l2-12Z"/><path d="M8 8h5M6 14h4m25 21h4m-6 5h5"/>',
        parts: '<path d="M34 8a11 11 0 0 0-13 14L8 35l5 5 13-13A11 11 0 0 0 40 14l-7 7-6-2-2-6 9-5Z"/>',
        travel: '<path d="M6 20h36v19H6zM11 20l3-8h20l3 8M17 12V8h14v4M6 28h36M12 39v3m24-3v3"/>',
    };

    const categoryGrid = document.querySelector("#categoryGrid");
    const productGrid = document.querySelector("#productGrid");
    const resultsSummary = document.querySelector("#resultsSummary");
    const emptyState = document.querySelector("#emptyState");
    const allProductsButton = document.querySelector(".category-toolbar .category-chip");
    const newsletterForm = document.querySelector("#newsletterForm");
    const newsletterStatus = document.querySelector("#newsletterStatus");
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");
    const requestedGroup = params.get("group");
    const requestedCategoryGroup = groups.find((group) => group.categories.includes(requestedCategory));
    let selectedGroupId = groups.find((group) => group.id === requestedGroup)?.id
        || requestedCategoryGroup?.id
        || null;
    let selectedCategory = null;

    function highResolutionImage(source) {
        const imageUrl = new URL(source);
        imageUrl.searchParams.set("w", "1200");
        imageUrl.searchParams.set("q", "88");
        return imageUrl.toString();
    }

    function createCategoryCard(group, index) {
        const categoryProducts = products.filter((product) => group.categories.includes(product.category));
        const imageProduct = products.find((product) => product.category === group.imageCategory) || categoryProducts[0];
        const card = document.createElement("button");
        card.type = "button";
        card.className = "category-card";
        card.dataset.group = group.id;
        card.setAttribute("aria-pressed", "false");
        card.setAttribute("aria-label", `${group.title}, ${categoryProducts.length} products. Explore collection.`);

        const image = document.createElement("img");
        image.src = highResolutionImage(imageProduct.image);
        image.alt = "";
        image.loading = index > 3 ? "lazy" : "eager";

        const info = document.createElement("span");
        info.className = "category-info";

        const icon = document.createElement("span");
        icon.className = "category-symbol";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = `<svg viewBox="0 0 48 48" focusable="false">${iconMarkup[group.icon]}</svg>`;

        const count = document.createElement("span");
        count.className = "category-count";
        count.textContent = `${categoryProducts.length} ${categoryProducts.length === 1 ? "PRODUCT" : "PRODUCTS"}`;

        const title = document.createElement("span");
        title.className = "category-card-title";
        title.textContent = group.title;

        const subtitle = document.createElement("span");
        subtitle.className = "category-subtitle";
        subtitle.textContent = group.categories.join(" · ");

        const action = document.createElement("span");
        action.className = "category-link";
        action.textContent = "Explore →";

        info.append(icon, count, title, subtitle, action);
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

        const button = document.createElement("button");
        button.type = "button";
        button.className = "add-to-cart";
        button.textContent = "+ ADD TO CART";
        button.setAttribute("aria-label", "Add " + product.name + " to cart");
        button.addEventListener("click", () => addToCart(product));

        info.append(category, title, price, button);
        card.append(image, info);
        return card;
    }

    function renderProducts() {
        const group = groups.find((item) => item.id === selectedGroupId);
        const visibleProducts = products.filter((product) => {
            const matchesCategory = selectedCategory
                ? product.category === selectedCategory
                : !group || group.categories.includes(product.category);
            return matchesCategory;
        });

        productGrid.replaceChildren(...visibleProducts.map(createProductCard));
        emptyState.hidden = visibleProducts.length > 0;
        resultsSummary.textContent = group
            ? `${visibleProducts.length} ${visibleProducts.length === 1 ? "product" : "products"} in ${group.title}`
            : `${visibleProducts.length} of ${products.length} products`;
    }

    function selectGroup(groupId, updateUrl = true, category = null) {
        const group = groups.find((item) => item.id === groupId);
        selectedGroupId = group?.id || null;
        selectedCategory = group?.categories.includes(category) ? category : null;

        categoryGrid.querySelectorAll("[data-group]").forEach((card) => {
            const isSelected = card.dataset.group === selectedGroupId;
            card.classList.toggle("is-active", isSelected);
            card.setAttribute("aria-pressed", String(isSelected));
        });

        allProductsButton.setAttribute("aria-pressed", String(!group));
        allProductsButton.classList.toggle("is-active", !group);

        if (updateUrl) {
            const url = new URL(window.location.href);
            url.searchParams.delete("category");
            url.searchParams.delete("group");
            if (group) {
                if (group.categories.length === 1) {
                    url.searchParams.set("category", group.categories[0]);
                } else {
                    url.searchParams.set("group", group.id);
                }
            }
            window.history.replaceState({}, "", url);
        }

        renderProducts();
    }

    groups.forEach((group, index) => categoryGrid.append(createCategoryCard(group, index)));
    categoryGrid.addEventListener("click", (event) => {
        const card = event.target.closest("[data-group]");
        if (!card) return;
        selectGroup(card.dataset.group);
        document.querySelector("#categoryProducts").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    allProductsButton.addEventListener("click", () => selectGroup(null));
    window.addEventListener("popstate", () => {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get("category");
        const group = groups.find((item) => item.id === urlParams.get("group"));
        if (group) {
            selectGroup(group.id, false);
        } else if (category) {
            const categoryGroup = groups.find((item) => item.categories.includes(category));
            selectGroup(categoryGroup?.id || null, false, category);

        } else {
            selectGroup(null, false);
        }
    });

    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        newsletterStatus.textContent = "Thanks for your interest. Newsletter sign-up is not connected yet.";
        newsletterForm.reset();
    });

    selectGroup(selectedGroupId, false, requestedGroup ? null : requestedCategory);
})();
