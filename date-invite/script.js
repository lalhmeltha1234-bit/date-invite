// I WhatsApp number default-in hetah hian dah sa rawh (91 leh i 10-digit number, '+' tel lo in)
const DEFAULT_WHATSAPP_NUMBER = "919862000000";

const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector(".no-button");
    const yesButton = document.querySelector(".yes-button");

    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    const params = new URLSearchParams(window.location.search);
    const waNumber = (params.get("wa") || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, "");
    const recipientTag = params.get("to") || "";

    const nextParams = new URLSearchParams();
    if (waNumber) {
        nextParams.set("wa", waNumber);
    }
    if (recipientTag) {
        nextParams.set("to", recipientTag);
    }

    const queryString = nextParams.toString();
    window.location.href = queryString ? `yes_page.html?${queryString}` : "yes_page.html";
}