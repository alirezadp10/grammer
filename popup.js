document.getElementById("saveBtn").addEventListener("click", () => {
    const apiKey = document.getElementById("apiKey").value.trim();
    if (!apiKey) {
        document.getElementById("status").innerText = "Please enter a valid key.";
        return;
    }

    chrome.storage.local.set({ apiKey }, () => {
        document.getElementById("status").innerText = "API Key saved!";
    });
});
