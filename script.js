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

const randomDogButton = document.getElementById("random-dog-button");
const randomDogStatus = document.getElementById("random-dog-status");
const randomDogImage = document.getElementById("random-dog-image");

if (randomDogButton && randomDogStatus && randomDogImage) {
    randomDogButton.addEventListener("click", () => {
        randomDogButton.disabled = true;
        randomDogStatus.textContent = "Loading a dog photo...";

        fetch("https://dog.ceo/api/breeds/image/random")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Dog photo request failed: ${response.status}`);
                }

                return response.json();
            })
            .then((data) => {
                if (data.status !== "success" || typeof data.message !== "string") {
                    throw new Error("Dog photo API returned an invalid response.");
                }

                randomDogImage.src = data.message;
                randomDogImage.hidden = false;
                randomDogStatus.textContent = "Random dog photo loaded.";
            })
            .catch((error) => {
                console.error("Could not load a random dog photo.", error);
                randomDogImage.hidden = true;
                randomDogStatus.textContent = "Could not load a dog photo. Please try again later.";
            })
            .finally(() => {
                randomDogButton.disabled = false;
            });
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
const contactStatus = document.getElementById("form-status");

if (contactForm && contactStatus) {
    const requiredFields = [
        { input: contactForm.elements.namedItem("name"), error: document.getElementById("name-error") },
        { input: contactForm.elements.namedItem("email"), error: document.getElementById("email-error") },
        { input: contactForm.elements.namedItem("phone"), error: document.getElementById("phone-error") },
        { input: contactForm.elements.namedItem("message"), error: document.getElementById("message-error") }
    ].filter((field) =>
        (field.input instanceof HTMLInputElement || field.input instanceof HTMLTextAreaElement) &&
        field.error instanceof HTMLElement
    );

    const getFieldError = (input) => {
        if (input.value.trim() === "") {
            return "This field is required.";
        }

        if (input.type === "email" && input.validity.typeMismatch) {
            return "Enter an email address in the format name@example.com.";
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
            field.input.setAttribute("aria-invalid", "false");
            field.error.textContent = "";
        });
    });

    contactForm.addEventListener("submit", async function (event) {
        contactStatus.replaceChildren();

        const invalidFields = requiredFields.filter((field) => updateFieldError(field, true));

        if (invalidFields.length > 0) {
            event.preventDefault();
            invalidFields[0].input.focus();
            return;
        }

        event.preventDefault();

        const submittedForm = event.currentTarget;
        const status = document.querySelector("#form-status");
        const sendButton = submittedForm.querySelector('button[type="submit"]');

        sendButton.disabled = true;
        status.textContent = "Sending your message…";

        try {
            const response = await fetch(submittedForm.action, {
                method: "POST",
                body: new FormData(submittedForm),
                headers: { Accept: "application/json" }
            });

            if (!response.ok) {
                throw new Error("Form submission failed");
            }

            submittedForm.reset();
            status.textContent = "Thanks! Your message was submitted successfully and will be forwarded to your configured email.";
        } catch {
            status.textContent = "Your message couldn't be sent. Please try again.";
        } finally {
            sendButton.disabled = false;
        }
    });
}
