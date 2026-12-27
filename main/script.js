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