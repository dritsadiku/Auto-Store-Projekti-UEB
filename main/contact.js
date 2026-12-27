const form = document.querySelector(".contact-form");
const message = form.elements.message;
const button = form.querySelector("button");
const notice = document.querySelector(".contact-success");

function checkMessage() {
    message.setCustomValidity(
        message.value.trim() ? "" : "Please enter a message."
    );
}

message.addEventListener("input", checkMessage);

form.addEventListener("submit", function(event) {

    event.preventDefault();

    checkMessage();

    if (!form.reportValidity()) {
        return;
    }

    form.reset();

    button.disabled = true;

    notice.hidden = false;

    notice.textContent = "Demo complete. No email was sent.";

    setTimeout(function() {
        notice.hidden = true;
        button.disabled = false;
    }, 3000);

});

button.disabled = false;