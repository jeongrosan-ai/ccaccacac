const form = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const result = document.getElementById("result");
const emoji = document.getElementById("emoji");
const specialButton = document.getElementById("specialButton");
const resultArea = document.getElementById("resultArea");

const nameResults = {
  "satya": { text: "MADDA GUDU PUKA 💀", emoji: "💀" },
  "satty": { text: "MADDA GUDU PUKA 💀", emoji: "💀" },
  "ram": { text: "MADDA GUDU PUKA 💀", emoji: "💀" },
  "stephen": { text: "Study for your Exams SUCKER 📚", emoji: "📚" },
  "stephen john": { text: "Study for your Exams SUCKER 📚", emoji: "📚" },
  "harshith": { text: "KOJJITH VAS 😂", emoji: "😂" },
  "eswar": { text: "Aatagadive anta kada 😎<br>LOVER BOY ❤️<br>TOPPER 🏆", emoji: "🏆", special: true },
  "sai": { text: "Aatagadive anta kada 😎<br>LOVER BOY ❤️<br>TOPPER 🏆", emoji: "🏆", special: true },
  "eswara sar": { text: "Aatagadive anta kada 😎<br>LOVER BOY ❤️<br>TOPPER 🏆", emoji: "🏆", special: true }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim().toLowerCase();

  specialButton.hidden = true;

  if (!name) {
    result.textContent = "Please enter your name first!";
    emoji.textContent = "🤔";
    return;
  }

  const match = nameResults[name];

  if (match) {
    result.innerHTML = match.text;
    emoji.textContent = match.emoji;
    specialButton.hidden = !match.special;
  } else {
    result.textContent = "You're not in the database... suspicious 👀";
    emoji.textContent = "🕵️";
  }

  resultArea.classList.remove("pop", "shake");
  void resultArea.offsetWidth;
  resultArea.classList.add("pop");
});

specialButton.addEventListener("click", () => {
  result.textContent = "Tere Gaand me Lund 😂💀";
  emoji.textContent = "💥";
  specialButton.hidden = true;

  resultArea.classList.remove("pop", "shake");
  void resultArea.offsetWidth;
  resultArea.classList.add("shake");
});
