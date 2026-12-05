
const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const translateButton = document.getElementById("translateButton");
const swapButton = document.getElementById("swapButton");
const clearButton = document.getElementById("clearButton");
const copyButton = document.getElementById("copyButton");
const charCount = document.getElementById("charCount");
const message = document.getElementById("message");

inputText.addEventListener("input", function () {
    charCount.textContent = inputText.value.length;
});

translateButton.addEventListener("click", async function () {
    const text = inputText.value.trim();

    message.textContent = "";

    if (!text) {
        message.textContent = "Please enter text to translate.";
        return;
    }

    translateButton.disabled = true;
    translateButton.textContent = "Translating...";
    outputText.textContent = "Please wait...";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: text,
                source: sourceLanguage.value,
                target: targetLanguage.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Translation failed.");
        }

        outputText.textContent = data.translation;
        message.textContent = "Translation completed successfully!";

    } catch (error) {
        outputText.textContent = "Translation could not be completed.";
        message.textContent = error.message;

    } finally {
        translateButton.disabled = false;
        translateButton.textContent = "Translate";
    }
});

swapButton.addEventListener("click", function () {
    const oldSource = sourceLanguage.value;

    sourceLanguage.value = targetLanguage.value;
    targetLanguage.value = oldSource;

    const oldText = inputText.value;
    inputText.value = outputText.textContent === "Your translation will appear here..."
        ? ""
        : outputText.textContent;

    if (oldText.trim()) {
        outputText.textContent = oldText;
    } else {
        outputText.textContent = "Your translation will appear here...";
    }

    charCount.textContent = inputText.value.length;
    message.textContent = "";
});

clearButton.addEventListener("click", function () {
    inputText.value = "";
    outputText.textContent = "Your translation will appear here...";
    charCount.textContent = "0";
    message.textContent = "";
});

copyButton.addEventListener("click", async function () {
    const translated = outputText.textContent;

    if (!translated || translated === "Your translation will appear here...") {
        message.textContent = "There is no translation to copy.";
        return;
    }

    try {
        await navigator.clipboard.writeText(translated);
        message.textContent = "Translation copied!";
    } catch {
        message.textContent = "Could not copy the text.";
    }
});
