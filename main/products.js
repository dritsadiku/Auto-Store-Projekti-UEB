const products = [
    {
        name: "Premium Car Tire",
        category: "Wheels & Tires",
        price: "€120",
        image: "https://images.unsplash.com/photo-1560707839-8b78099ae077?w=700"
    },
    {
        name: "Alloy Wheel",
        category: "Wheels & Tires",
        price: "€250",
        image: "https://images.unsplash.com/photo-1769021955485-6c5b374ae561?w=700"
    },
    {
        name: "Leather Seat Cover",
        category: "Interior Accessories",
        price: "€90",
        image: "https://images.unsplash.com/photo-1756239772853-dd42ad5115c3?w=700"
    },
    {
        name: "Car Floor Mat",
        category: "Interior Accessories",
        price: "€35",
        image: "https://images.unsplash.com/photo-1626966473515-71dc32f2aedd?w=700"
    },
    {
        name: "Sport Steering Wheel",
        category: "Interior Accessories",
        price: "€150",
        image: "https://images.unsplash.com/photo-1480899867580-7a253ea5b8e2?w=700"
    },
    {
        name: "Car Phone Holder",
        category: "Car Accessories",
        price: "€25",
        image: "https://images.unsplash.com/photo-1504507533977-0a4b3f61ff36?w=700"
    },
    {
        name: "Car Headlight",
        category: "Car Accessories",
        price: "€75",
        image: "https://images.unsplash.com/photo-1699078577370-c8300fc184e9?w=700"
    },
    {
        name: "Car Audio Speaker",
        category: "Car Accessories",
        price: "€60",
        image: "https://images.unsplash.com/photo-1675016801986-04c7223ec8d8?w=700"
    },
    {
        name: "Gear Shift Knob",
        category: "Interior Accessories",
        price: "€40",
        image: "https://images.unsplash.com/photo-1774830200682-ee7d924dd3f0?w=700"
    },
    {
        name: "Interior Cleaning Spray",
        category: "Car Care",
        price: "€18",
        image: "https://images.unsplash.com/photo-1789122848497-1538bd70d8ca?w=700"
    },
    {
        name: "Car Wash Spray Bottle",
        category: "Car Care",
        price: "€12",
        image: "https://images.unsplash.com/photo-1612766995016-3638f877af2f?w=700"
    },
    {
        name: "Car Roof Rack",
        category: "Car Accessories",
        price: "€190",
        image: "https://images.unsplash.com/photo-1788581273788-4444b5d87ab2?w=700"
    },
    {
        name: "Sport Exhaust Pipe",
        category: "Performance Parts",
        price: "€220",
        image: "https://images.unsplash.com/photo-1692309175422-b9d614f4764e?w=700"
    },
    {
        name: "Car Battery",
        category: "Electrical Parts",
        price: "€140",
        image: "https://images.unsplash.com/photo-1764122623556-90a7d480df53?w=700"
    },
    {
        name: "Engine Air Filter",
        category: "Engine Parts",
        price: "€30",
        image: "https://images.unsplash.com/photo-1779174682243-2fb7a6617316?w=700"
    },
    {
        name: "Dash Camera",
        category: "Car Accessories",
        price: "€85",
        image: "https://images.unsplash.com/photo-1737676122106-39cd380fcc44?w=700"
    },
    {
        name: "Side Mirror",
        category: "Car Parts",
        price: "€110",
        image: "https://images.unsplash.com/photo-1648195855338-27ed8c1690cf?w=700"
    },
    {
        name: "Brake Pad",
        category: "Car Parts",
        price: "€55",
        image: "https://images.unsplash.com/photo-1687675482338-6a958e871435?w=700"
    },
    {
        name: "GPS Navigation",
        category: "Car Electronics",
        price: "€95",
        image: "https://images.unsplash.com/photo-1733135029996-a447004b7bb0?w=700"
    },
    {
        name: "Spark Plugs",
        category: "Engine Parts",
        price: "€28",
        image: "https://images.unsplash.com/photo-1679712547753-eaaf4dad4af8?w=700"
    },
    {
        name: "Car Jack",
        category: "Car Tools",
        price: "€65",
        image: "https://images.unsplash.com/photo-1791961895380-893d10885833?w=700"
    },
    {
        name: "Car Key and Remote",
        category: "Car Accessories",
        price: "€45",
        image: "https://images.unsplash.com/photo-1576411666423-53e284986604?w=700"
    },
    {
        name: "Roof Cargo Box",
        category: "Travel Accessories",
        price: "€280",
        image: "https://images.unsplash.com/photo-1785526661737-a2e7d40facfa?w=700"
    },
    {
        name: "Engine Oil",
        category: "Car Care",
        price: "€22",
        image: "https://images.unsplash.com/photo-1613214293055-5678e2f6d7de?w=700"
    }
];

const container = document.querySelector(".product-container");
const filter = document.querySelector("#categoryFilter");
const panel = document.querySelector(".cart-panel");
const items = document.querySelector("#items");
const cartCount = document.querySelector("#count");
const cartTotal = document.querySelector(".cart-total");
const cartButton = document.querySelector(".cart-toggle");
const closeButton = document.querySelector(".cart-heading button");
const continueButton = document.querySelector(".continue-shopping");
const template = document.querySelector("#productTemplate");

const categories = [
    ...new Set(products.map(product => product.category))
];

categories.forEach(function(category) {
    filter?.add(new Option(category, category));
});

const cards = (container && template ? products : []).map(product => {

    const card = template.content.firstElementChild.cloneNode(true);

    const image = card.querySelector("img");

    image.src = product.image;
    image.alt = product.name;

    card.querySelector(".product-category").textContent = product.category;

    card.querySelector("h3").textContent = product.name;

    card.querySelector(".product-price").textContent = product.price;

    container.append(card);

    return card;
});

function filterProducts() {

    if (!filter) {
        return;
    }

    cards.forEach(function(card, index) {

        card.hidden =
            filter.value !== "" &&
            products[index].category !== filter.value;

    });
}

filter?.addEventListener("change", filterProducts);

filterProducts();

function loadCart() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("cart") || "[]"
        );

        if (!Array.isArray(saved)) {
            return [];
        }

        return saved.filter(function(item) {

            return item &&
                Number.isSafeInteger(item.quantity) &&
                item.quantity > 0 &&
                products.some(product => product.name === item.name);

        });

    } catch {
        return [];
    }
}

let cart = loadCart();

function saveCart() {

    try {

        localStorage.setItem("cart", JSON.stringify(cart));

    } catch {

        console.warn("Cart storage unavailable");

    }

    renderCart();
}

function renderCart() {

    if (!items || !cartCount || !cartTotal) {
        return;
    }

    let count = 0;
    let total = 0;

    items.replaceChildren();

    if (cart.length === 0) {
        items.textContent = "Your cart is empty.";
    }

    cart.forEach(function(item) {

        const product = products.find(function(product) {
            return product.name === item.name;
        });

        if (!product) {
            return;
        }

        count += item.quantity;

        total += Number(
            product.price.replace("€", "")
        ) * item.quantity;

        const row = document.createElement("div");

        row.className = "cart-item";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;

        const details = document.createElement("div");

        const title = document.createElement("h3");

        title.textContent = product.name;

        const price = document.createElement("p");

        price.textContent = product.price + " × " + item.quantity;

        const remove = document.createElement("button");

        remove.type = "button";
        remove.textContent = "Remove";

        remove.addEventListener("click", function() {

            cart = cart.filter(function(product) {
                return product.name !== item.name;
            });

            saveCart();
        });

        details.append(title, price, remove);

        row.append(image, details);

        items.append(row);
    });

    cartCount.textContent = count;

    cartTotal.textContent = "Total: €" + total.toFixed(2);
}

function addToCart(product) {

    const existing = cart.find(function(item) {
        return item.name === product.name;
    });

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    panel?.showModal();
}

cards.forEach(function(card, index) {

    const button = card.querySelector("button");

    button.addEventListener("click", function() {

        addToCart(products[index]);

    });

});

cartButton?.addEventListener("click", function() {

    panel?.showModal();

});

closeButton?.addEventListener("click", function() {

    panel?.close();

});

continueButton?.addEventListener("click", function() {

    panel?.close();

});

panel?.addEventListener("click", function(event) {

    const rectangle = panel.getBoundingClientRect();

    if (
        event.clientX < rectangle.left ||
        event.clientX > rectangle.right ||
        event.clientY < rectangle.top ||
        event.clientY > rectangle.bottom
    ) {
        panel.close();
    }

});

window.addEventListener("storage", function() {

    cart = loadCart();

    renderCart();

});

window.addEventListener("pageshow", function() {

    cart = loadCart();

    renderCart();

});

renderCart();