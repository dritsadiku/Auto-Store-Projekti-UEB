const image = document.querySelector(".about-image img");

function showTextOnly() {
    document.querySelector(".about-image").hidden = true;

    document.querySelector(".about-content")
        .classList.add("no-image");
}

image.addEventListener("error", showTextOnly);

if (image.complete && !image.naturalWidth) {
    showTextOnly();
}