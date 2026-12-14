const navLinks = document.querySelectorAll(".navbar a");
navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });
        link.classList.add("active");
    });
});

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(function(card) {

    card.addEventListener("click", function() {

        categoryCards.forEach(function(item) {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        const categoryName = card.querySelector("h3").textContent;

        const message = document.getElementById("searchMessage");

        message.textContent = "You selected: " + categoryName;

        setTimeout(function() {
        message.textContent = "";
        }, 3000);
    });
});

const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCards = 0;

    categoryCards.forEach(function(card) {

        const categoryName = card.querySelector("h3").textContent.toLowerCase();

        if (categoryName.includes(searchText)) {
            card.style.display = "block";
            visibleCards++;
        } else {
            card.style.display = "none";
        }

    });

    if (visibleCards === 0) {
        searchMessage.textContent = "No categories found!";
    } else {
        searchMessage.textContent = "";
    }

});

const categoryNames = Array.from(categoryCards).map(function(card) {
    return card.querySelector("h3").textContent;
});

const filteredCategories = categoryNames.filter(function(name) {
    return name.includes("Car");
});

console.log("All categories:", categoryNames);
console.log("Filtered categories:", filteredCategories);

const totalCategories = categoryNames.reduce(function(total, name) {
    return total + 1;
}, 0);

console.log("Total categories:", totalCategories);

$(document).ready(function() {

    $("#searchInput").focus(function() {
        $(this).css("border", "2px solid red");
    });

    $("#searchInput").blur(function() {
        $(this).css("border", "");
    });

});