# ✨ Text Highlighter Corrector (Chrome Extension)

This Chrome extension lets you **highlight text on any webpage** and instantly get a **corrected version** using the [DeepInfra OpenAI-compatible API](https://deepinfra.com).  
When you select text, a small icon appears — clicking it sends the text to the API and shows the corrected sentence inline.

---

## 🚀 Features
- Highlight any text on a webpage.
- Click a floating icon to fetch corrections.
- Corrected text appears in a tooltip below your selection.
- Extension popup for securely saving your **API key**.
- Uses Chrome’s `storage.local` (your key stays in your browser).

---

## 🔑 API Key Requirement

⚠️ **You must provide your own DeepInfra API key** for this extension to work.  
Without an API key, you’ll see the message:  


- Sign up at [DeepInfra](https://deepinfra.com) to get an API key.
- Enter your key in the popup (click the extension icon).
- The key is stored locally in Chrome (`chrome.storage.local`).

---

## 🛠️ Setup Instructions

1. **Clone this repo** or download the files.
2. **Load the extension into Chrome**:
    - Open `chrome://extensions/`
    - Enable **Developer mode** (top right).
    - Click **Load unpacked** and select the project folder.
3. **Set your API key**:
    - Click the extension icon in the toolbar.
    - Enter your DeepInfra API key (`Bearer sk-xxxx`).
    - Click **Save**.

---

## 🖼️ Usage
1. Highlight any text on a webpage.
2. A small circular icon will appear near your selection.
3. Click the icon.
4. A yellow tooltip will appear with the corrected version of your text.