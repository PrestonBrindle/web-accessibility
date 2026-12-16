# Accessible Interface Lab

A dependency-free demonstration of selected inclusive web interface patterns: semantic landmarks, skip navigation, visible focus, labeled forms, error descriptions, live status and native modal dialogs.

## Run
Open index.html or use `python -m http.server 8000`. No information is sent or stored.

## Manual accessibility checklist
- Use Tab from page load; activate the skip link and check focus and reading order.
- Submit an empty form; check error descriptions, invalid states and focus on the first invalid field.
- Correct each error; enter a malformed email; verify the appropriate message.
- Submit valid data; verify the live success message.
- Open the modal with keyboard, check focus containment, close with Escape, and check focus restoration.
- Test at 320 CSS px, 200% and 400% zoom; inspect text contrast and try a screen reader.

## Scope
This example illustrates techniques relevant to accessibility; it is not an audited WCAG-conformant product. Browser, screen reader, and contrast testing remain pending. AI-assisted portfolio demonstration. To deploy, enable GitHub Pages from main / root.

## Automated checks

Run `node --test tests.mjs` with Node.js 20 or newer. The suite checks source structure, JavaScript syntax, and selected logic or mocked interactions. The assertions were verified against the committed source in a JavaScript harness; the Node CLI and real-browser checks have not been run here. These are not end-to-end tests.
