// --- CONFIG ---
const API_URL = "https://api.deepinfra.com/v1/openai/chat/completions";
const MODEL = "meta-llama/Meta-Llama-3-8B-Instruct";

// --- HELPERS ---
function removeElement(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

function createSvgIcon(rect) {
    const svgNS = "http://www.w3.org/2000/svg";
    const tooltip = document.createElementNS(svgNS, "svg");
    tooltip.setAttribute("id", "highlight-tooltip");
    tooltip.setAttribute("fill", "#000000");
    tooltip.setAttribute("width", "24");
    tooltip.setAttribute("height", "24");
    tooltip.setAttribute("viewBox", "0 0 24 24");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
        "d",
        "M19.146 4.854l-1.489 1.489A8 8 0 1 0 12 20a8.094 8.094 0 0 0 7.371-4.886 1 1 0 1 0-1.842-.779A6.071 6.071 0 0 1 12 18a6 6 0 1 1 4.243-10.243l-1.39 1.39a.5.5 0 0 0 .354.854H19.5A.5.5 0 0 0 20 9.5V5.207a.5.5 0 0 0-.854-.353z"
    );
    tooltip.appendChild(path);

    Object.assign(tooltip.style, {
        position: "fixed",
        background: "white",
        padding: "2px",
        borderRadius: "50%",
        boxShadow: "0px 0px 5px black",
        top: `${rect.bottom + 5}px`,
        left: `${rect.left}px`,
        zIndex: 9999,
        cursor: "pointer"
    });

    return tooltip;
}

function createLabel(rect, text = "Loading...") {
    const label = document.createElement("div");
    label.id = "highlight-label";
    label.innerText = text;

    Object.assign(label.style, {
        position: "fixed",
        top: `${rect.bottom + 35}px`, // below icon
        left: `${rect.left}px`,
        background: "yellow",
        color: "black",
        padding: "4px 8px",
        borderRadius: "4px",
        boxShadow: "0px 0px 5px rgba(0,0,0,0.3)",
        fontSize: "14px",
        zIndex: 9999,
        maxWidth: "300px",
        whiteSpace: "normal",
        wordBreak: "break-word"
    });

    return label;
}

async function fetchCorrection(text) {
    try {
        const apiKey = await getApiKey();
        if (!apiKey) return "No API key set. Please add it in the extension options.";

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": apiKey
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [
                    {
                        role: "user",
                        content: `Correct this sentence. Reply ONLY in JSON with the structure: {"corrected": "<corrected sentence>"}. Sentence: "${text}"`
                    }
                ]
            })
        });

        const data = await response.json();
        const raw = data?.choices?.[0]?.message?.content || "";

        try {
            const parsed = JSON.parse(raw);
            return parsed.corrected || raw;
        } catch {
            return raw.trim();
        }
    } catch (err) {
        console.error("API error:", err);
        return "Error fetching response";
    }
}

// --- MAIN ---
document.addEventListener("mouseup", () => {
    const selection = window.getSelection();
    const text = selection ? selection.toString().trim() : "";
    if (!text) return;

    // cleanup old
    removeElement("highlight-tooltip");
    removeElement("highlight-label");

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    // create icon
    const tooltip = createSvgIcon(rect);
    document.body.appendChild(tooltip);

    // when clicking the icon, fetch response + show label
    tooltip.addEventListener("click", async (e) => {
        e.stopPropagation();

        removeElement("highlight-label");
        const label = createLabel(rect);
        document.body.appendChild(label);

        const result = await fetchCorrection(text);
        label.innerText = result;
    });

    // remove tooltip + label on outside click
    setTimeout(() => {
        const removeTooltip = (e) => {
            if (e.target !== tooltip && !tooltip.contains(e.target)) {
                removeElement("highlight-tooltip");
                removeElement("highlight-label");
                document.removeEventListener("click", removeTooltip);
            }
        };
        document.addEventListener("click", removeTooltip);
    }, 1000);
});

async function getApiKey() {
    return new Promise((resolve) => {
        chrome.storage.local.get(["apiKey"], (result) => {
            resolve(result.apiKey || "");
        });
    });
}