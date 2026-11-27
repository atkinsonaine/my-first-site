const menuToggle = document.querySelector(".menu-toggle");
const menuLinks = document.getElementById("primary-menu");

if (menuToggle && menuLinks) {
    const mobileMenu = window.matchMedia("(max-width: 768px)");

    const updateMenuForScreen = () => {
        menuToggle.hidden = false;
        menuLinks.hidden = mobileMenu.matches;
        menuToggle.setAttribute("aria-expanded", String(!menuLinks.hidden));
    };

    updateMenuForScreen();

    if (mobileMenu.addEventListener) {
        mobileMenu.addEventListener("change", updateMenuForScreen);
    } else {
        mobileMenu.addListener(updateMenuForScreen);
    }

    menuToggle.addEventListener("click", () => {
        menuLinks.hidden = !menuLinks.hidden;
        menuToggle.setAttribute("aria-expanded", String(!menuLinks.hidden));
    });

    menuLinks.addEventListener("click", (event) => {
        if (mobileMenu.matches && event.target instanceof Element && event.target.closest("a")) {
            menuLinks.hidden = true;
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

const factsButton = document.querySelector(".pet-facts-toggle");
const petFacts = document.querySelectorAll(
    ".kilo-chihuahua-facts, .dean-snowshoe-cat-facts, .philly-white-pitbull-facts"
);

if (factsButton) {
    petFacts.forEach((facts) => facts.classList.add("pet-facts-hidden"));

    factsButton.addEventListener("click", () => {
        const factsAreHidden = petFacts[0]?.classList.contains("pet-facts-hidden");

        petFacts.forEach((facts) => {
            facts.classList.toggle("pet-facts-hidden", !factsAreHidden);
        });

        factsButton.setAttribute("aria-expanded", String(Boolean(factsAreHidden)));
        factsButton.textContent = factsAreHidden ? "Hide pet facts" : "Show pet facts";
    });
} 
// BUTTON CHANGES CONTENT

const messageButton = document.getElementById("messageButton");
const message = document.getElementById("message");

if (messageButton && message) {
    messageButton.addEventListener("click", function () {
        message.textContent = "Thanks for visiting my pet corner!";
    });
}


// STYLE CHANGES WHEN TYPING

const petInput = document.getElementById("petInput");

if (petInput) {
    petInput.addEventListener("input", function () {
        petInput.classList.toggle("active", petInput.value.length > 0);
    });
}


// DYNAMIC LIST

const favoriteInput = document.getElementById("favoriteInput");
const addButton = document.getElementById("addButton");
const favoriteList = document.getElementById("favoriteList");

if (favoriteInput && addButton && favoriteList) {
    addButton.addEventListener("click", function () {

        const favoriteText = favoriteInput.value.trim();

        if (favoriteText === "") {
            return;
        }

        const newItem = document.createElement("li");
        newItem.append(document.createTextNode(favoriteText), document.createTextNode(" "));

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", function () {
            newItem.remove();
        });

        newItem.appendChild(removeButton);
        favoriteList.appendChild(newItem);
        favoriteInput.value = "";
    });
}

const contactForm = document.querySelector(".contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactStatus) {
    const requiredFields = [
        { input: contactForm.elements.namedItem("name"), error: document.getElementById("name-error") },
        { input: contactForm.elements.namedItem("email"), error: document.getElementById("email-error") },
        { input: contactForm.elements.namedItem("message"), error: document.getElementById("message-error") }
    ].filter((field) => field.input instanceof HTMLInputElement || field.input instanceof HTMLTextAreaElement);

    const getFieldError = (input) => {
        if (input.value.trim() === "") {
            return "This field is required.";
        }

        if (input.type === "email" && !input.validity.valid) {
            return "Please enter a valid email address.";
        }

        return "";
    };

    const updateFieldError = (field, showError) => {
        const errorMessage = getFieldError(field.input);
        field.input.setAttribute("aria-invalid", String(Boolean(showError && errorMessage)));
        field.error.textContent = showError ? errorMessage : "";
        return errorMessage;
    };

    requiredFields.forEach((field) => {
        field.input.addEventListener("input", () => {
            const hasError = field.input.getAttribute("aria-invalid") === "true";
            if (hasError) {
                updateFieldError(field, true);
            }
        });
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        contactStatus.replaceChildren();

        const invalidFields = requiredFields.filter((field) => updateFieldError(field, true));

        if (invalidFields.length > 0) {
            invalidFields[0].input.focus();
            return;
        }

        const formData = new FormData(contactForm);
        const name = formData.get("name");
        const email = formData.get("email");
        const reply = formData.get("reply") || "Not specified";
        const message = formData.get("message");
        const subject = `Website message from ${name}`;
        const body = [
            `Name: ${name}`,
            `Email: ${email}`,
            `Preferred reply method: ${reply}`,
            "",
            "Message:",
            message
        ].join("\n");
        const emailLink = document.createElement("a");

        emailLink.href = `mailto:aineatkinsonphoto@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        emailLink.textContent = "Open your email app to send your message";

        contactStatus.replaceChildren(emailLink);
    });
}
