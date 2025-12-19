🌙 Universal Dark Mode (Per-Site) – Chrome Extension

A lightweight, per-site dark mode Chrome extension built using safe CSS overrides and browser APIs, designed to improve readability on websites that lack a native dark theme — without breaking layouts, editors, or modern SPAs.

This project focuses on engineering trade-offs, UX correctness, and real-world constraints, not just visual inversion.

✨ Features
🌗 Per-site dark mode

Dark mode applies only to websites you explicitly enable
New websites remain in light mode by default

⚡ No FOUC (Flash of Unstyled Content)
Dark mode CSS injected at document_start

🎯 High-contrast & readable
Fixes poor text contrast on text-heavy sites
Improves readability of tables, blocks, and content areas

🧠 Safe CSS strategy
No global transparency hacks
Prevents broken cards, overlays, and modals

🧩 Editor-aware

Code editors (Ace, CodeMirror, textarea) are intentionally excluded to avoid breaking syntax highlighting

🔒 Manifest V3 + CSP compliant
No inline scripts

Follows Chrome security best practices
🛠️ Tech Stack
HTML – popup UI
CSS – dark mode styles (global + heuristic rules)
Vanilla JavaScript – content scripts & popup logic
Chrome Extension APIs (Manifest V3)
No frameworks. No backend. No tracking.

📁 Project Structure & File Responsibilities
dark-mode-extension/
├── manifest.json
├── content.js
├── styles.css
├── popup.html
├── popup.js
├── popup.css
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png

File Breakdown
manifest.json

Chrome extension configuration
Declares permissions, content scripts, icons

Uses Manifest Version 3
Injects CSS + JS at document_start to prevent FOUC

content.js
Runs on every page load
Applies or removes the dark-mode class per hostname
Uses chrome.storage.local to remember site preferences
Listens for messages from the popup
Includes a MutationObserver to handle dynamically loaded content

styles.css
Core dark-mode styling
Uses safe global defaults
Avoids transparency
Improves text contrast
Includes heuristics for:
cards
tables
modals
popups
Explicitly excludes code editors to preserve usability

popup.html
Popup UI structure
Contains no inline JavaScript (CSP-safe)

popup.js
Handles user interaction
Sends toggle messages to the active tab
Filters restricted pages (chrome://, about:)
Uses chrome.runtime.lastError to prevent console noise

popup.css
Styling for popup UI
Keeps popup readable and minimal

icons/
Extension icons in required sizes:
16×16 (toolbar)
48×48 (extensions page)
128×128 (store / metadata)

🔌 Chrome APIs Used
chrome.storage.local

Stores per-site dark mode preferences
Data never leaves the user’s device
chrome.tabs

Detects the currently active tab
Sends messages to content scripts
chrome.runtime.onMessage

Communication between popup and content script
MutationObserver (Web API)

Ensures dark mode persists on dynamically loaded content (SPAs)

🔐 Permissions & Privacy
Permissions Used
"permissions": ["storage", "activeTab"]

Why they are needed:
storage → save per-site preferences
activeTab → communicate with the current page only

Privacy Policy (Simple & Honest)
❌ No analytics
❌ No tracking
❌ No external network requests
❌ No user data collection

All preferences are stored locally in the browser.
⚠️ Known Issues & Limitations
This extension intentionally avoids unsafe behavior, which introduces some limits:
CSS-only limitations
Some modern SPAs (e.g. LinkedIn header) reapply styles via JavaScript
SVG icons and images cannot be recolored reliably
Canvas-based content is unaffected
Code editors
Syntax editors manage their own theming
Overriding them globally breaks readability
Editors are therefore excluded by design
A fully universal dark mode requires JavaScript-based color analysis (as used by Dark Reader), which is outside the scope of this project.

🧠 Design Decisions & Trade-offs
❌ No global filter: invert()
❌ No forced transparency
❌ No aggressive * { background } hacks

✅ Per-site opt-in instead of global toggle
✅ Conservative CSS overrides
✅ UX stability over visual perfection

These decisions prioritize readability, safety, and maintainability.
🧪 Tested On
✅ Codeforces
✅ Wikipedia
✅ GeeksforGeeks

✅ Medium
⚠️ LinkedIn (partial — header controlled by JS)

🚀 Installation (Developer Mode)
Clone or download this repository
Open Chrome → chrome://extensions
Enable Developer mode
Click Load unpacked
Select the project folder

📝 Changelog
v1.0.0
Initial release
Per-site dark mode
No FOUC
CSP-safe popup
Editor exclusion
MutationObserver support
Documented limitations

📜 License
MIT License
You are free to:
Use
Modify
Distribute
With attribution.

🙏 Acknowledgements
Inspired by real-world limitations discovered while using Codeforces and LinkedIn
Conceptual learning from Dark Reader (design philosophy, not code)
Chrome Extension documentation

👨‍💻 Author
Priyanshu Raj
B.Tech CSE, NIT Jamshedpur
Interested in frontend engineering, UX, browser internals, and real-world problem solving.