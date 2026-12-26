/**
 * Types out a short backend-flavored snippet inside the hero terminal.
 * Purely decorative; the loop is intentionally slow and subtle.
 */
(function () {
  const codeElement = document.getElementById("terminalCode");
  if (!codeElement) return;

  const lines = [
    "$ python app.py",
    "* Serving Flask app 'app'",
    "* Running on http://127.0.0.1:5000",
    "",
    "class BackendDeveloper:",
    "    def __init__(self):",
    "        self.stack = ['Python', 'Flask', 'SQL']",
    "        self.mindset = 'clean & scalable code'",
    "",
    "    def solve(self, problem):",
    "        return 'well-tested solution'",
  ];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    codeElement.textContent = lines.join("\n");
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let rendered = "";

  function typeNextChar() {
    if (lineIndex >= lines.length) {
      setTimeout(() => {
        rendered = "";
        lineIndex = 0;
        charIndex = 0;
        codeElement.textContent = "";
        typeNextChar();
      }, 2600);
      return;
    }

    const currentLine = lines[lineIndex];

    if (charIndex <= currentLine.length) {
      codeElement.textContent = rendered + currentLine.slice(0, charIndex);
      charIndex += 1;
      setTimeout(typeNextChar, 18 + Math.random() * 24);
    } else {
      rendered += `${currentLine}\n`;
      lineIndex += 1;
      charIndex = 0;
      setTimeout(typeNextChar, 220);
    }
  }

  typeNextChar();
})();
