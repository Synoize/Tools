
// ADD YOUR GEMINI API KEY HERE
const GEMINI_API_KEY = "AIzaSyA-inwNHwsA5Qi99YQDrZG8bpGNMlb6xK0";

const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userMessage");

function addMessage(text, sender) {
    const bubble = document.createElement("div");

    if (sender === "user") {
        bubble.className =
            "ml-auto bg-blue-600/90 text-white px-4 py-2 rounded-2xl max-w-[75%]";
    } else {
        bubble.className =
            "mr-auto bg-gray-200 text-gray-900 px-4 py-2 rounded-2xl max-w-[75%]";
    }

    bubble.innerText = text;
    chatBox.appendChild(bubble);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping() {
    const bubble = document.createElement("div");
    bubble.id = "typingIndicator";
    bubble.className =
        "mr-auto bg-gray-200 text-gray-500 px-4 py-2 rounded-2xl max-w-[50%] italic";
    bubble.innerText = "Typing...";
    chatBox.appendChild(bubble);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function hideTyping() {
    const el = document.getElementById("typingIndicator");
    if (el) el.remove();
}

async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    showTyping();
    const response = await askGemini(text);
    hideTyping();

    addMessage(response, "bot");
}

async function askGemini(userText) {
    const prompt = `
            You are an AI Financial Advisor.
            Explain the user’s financial question/result in very simple language.

            User says: ${userText}

            Respond in:
            - 2–3 line explanation
            - 1–2 line tip or warning
            `;

    try {
        const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }]
                }),
            }
        );

        const data = await res.json();
        return (
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "Sorry, I couldn't understand. Try again."
        );

    } catch (e) {
        return "⚠️ Network or API error. Check API key.";
    }
}
