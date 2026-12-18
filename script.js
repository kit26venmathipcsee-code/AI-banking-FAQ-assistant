// ---------- Settings ----------
// Backend address (run server.js locally to use it)
const BACKEND_URL = "http://localhost:3000/ask";

// ---------- Backup FAQ data ----------
// Used when the backend is not running (for example on GitHub Pages)
const backupFaqs = [
  { keywords: ["open", "account", "new account"], answer: "To open a savings account, visit your nearest branch with Aadhaar, PAN and a passport-size photo, or apply online through the bank's app." },
  { keywords: ["minimum", "balance"], answer: "The minimum balance depends on the account type. A regular savings account usually needs about ₹1,000 to ₹5,000, while salary and zero-balance accounts need none." },
  { keywords: ["lost", "stolen", "block", "card"], answer: "If your card is lost, block it immediately through the mobile app, net banking, or by calling customer care. Then request a new card." },
  { keywords: ["home loan", "loan", "interest"], answer: "Home loan interest rates usually range from about 8% to 10% per year, depending on your credit score, amount and tenure." },
  { keywords: ["pin", "reset", "forgot"], answer: "You can reset your ATM PIN using the mobile app, net banking, or at any ATM using the 'Green PIN' option with your registered mobile number." },
  { keywords: ["upi", "gpay", "phonepe"], answer: "To use UPI, link your mobile number with your bank account in a UPI app, create a UPI PIN, and you can start sending money." },
  { keywords: ["net banking", "internet banking", "online banking"], answer: "You can register for net banking on the bank's website using your account number, registered mobile number and debit card details." },
  { keywords: ["transfer", "neft", "imps", "rtgs"], answer: "NEFT, IMPS and RTGS are used for transferring money. IMPS is instant, NEFT works in batches, and RTGS is for large amounts (₹2 lakh and above)." },
  { keywords: ["credit card", "apply"], answer: "To apply for a credit card, you need a steady income and a good credit score. You can apply online or at a branch with ID and income proof." },
  { keywords: ["fixed deposit", "fd"], answer: "A Fixed Deposit (FD) lets you deposit money for a fixed period at a fixed interest rate. Rates are usually higher than a savings account." },
  { keywords: ["hello", "hi", "hey"], answer: "Hello! 👋 How can I help you with your banking questions today?" },
  { keywords: ["thank"], answer: "You're welcome! Let me know if you have any other questions." }
];

function getBackupAnswer(question) {
  const q = question.toLowerCase();
  for (const faq of backupFaqs) {
    for (const word of faq.keywords) {
      if (q.includes(word)) return faq.answer;
    }
  }
  return "Sorry, I don't have an answer for that yet. Please try asking about accounts, cards, loans, UPI or transfers.";
}

// ---------- Page elements ----------
const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chips = document.querySelectorAll(".chip");

// ---------- Helper functions ----------
function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = "message " + sender;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  return div;
}

async function getAnswer(question) {
  try {
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: question })
    });
    const data = await response.json();
    return data.answer;
  } catch (error) {
    // Backend is not running, so use the backup answers
    return getBackupAnswer(question);
  }
}

async function handleQuestion(question) {
  addMessage(question, "user");
  const typing = addMessage("Typing...", "bot");
  const answer = await getAnswer(question);
  typing.textContent = answer;
  chatBox.scrollTop = chatBox.scrollHeight;
}

// ---------- Events ----------
chatForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const question = userInput.value.trim();
  if (question === "") return;
  userInput.value = "";
  handleQuestion(question);
});

chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    handleQuestion(chip.textContent);
  });
});

// ---------- Welcome message ----------
addMessage("Hi! I'm your AI Banking FAQ Assistant. Ask me a question or tap a suggestion below.", "bot");
