// Simple beginner-level backend using Node.js + Express
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());          // allows the frontend to talk to this server
app.use(express.json());  // lets us read JSON sent from the frontend

// Our small "knowledge base" of FAQs
const faqs = [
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

// Find the best answer by checking keywords
function findAnswer(question) {
  const q = question.toLowerCase();
  for (const faq of faqs) {
    for (const word of faq.keywords) {
      if (q.includes(word)) {
        return faq.answer;
      }
    }
  }
  return "Sorry, I don't have an answer for that yet. Please try asking about accounts, cards, loans, UPI or transfers.";
}

// Test route
app.get("/", (req, res) => {
  res.send("Banking FAQ backend is running!");
});

// Main route: frontend sends a question, we send back an answer
app.post("/ask", (req, res) => {
  const question = req.body.question || "";
  const answer = findAnswer(question);
  res.json({ answer: answer });
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
