// ================== IMPROVED NLP-STYLE CHATBOT ==================

const faqs = [
  { question: "What is your return policy?", answer: "You can return any product within 30 days of purchase with original packaging." },
  { question: "How long does shipping take?", answer: "Standard shipping takes 5-7 business days. Express delivery is available." },
  { question: "How can I track my order?", answer: "You can track your order using the tracking link sent to your email." },
  { question: "How do I cancel my order?", answer: "You can cancel your order within 24 hours of placing it." },
  { question: "What payment methods do you accept?", answer: "We accept UPI, Credit Card, Debit Card, Net Banking and Digital Wallets." },
  { question: "Do you have warranty?", answer: "All products come with 1 year manufacturer's warranty." },
  { question: "Do you offer international shipping?", answer: "Yes, we provide international shipping to many countries." },
  { question: "How can I contact support?", answer: "You can contact us at support@chatbot.com or call 1800-123-456." },
  { question: "Do you have any offers or discounts?", answer: "Yes, we have special festive offers running this month." },
  { question: "What is your exchange policy?", answer: "Exchange is available within 7 days if the product is unused." },
  { question: "Is my data safe?", answer: "Yes, we use 256-bit SSL encryption. Your data is completely secure." },
  { question: "Do you have EMI option?", answer: "Yes, EMI options are available on credit cards and selected wallets." },
  { question: "How to register complaint?", answer: "You can raise a complaint from your account dashboard or contact support." },
  { question: "What is your refund process?", answer: "Refunds are processed within 7-10 business days after return approval." },
  { question: "Do you sell original products?", answer: "Yes, we only sell 100% genuine and original products." },
  { question: "hello", answer: "Hello! How can I help you today?" },
  { question: "hi", answer: "Hi there! How can I assist you?" },
  { question: "how are you", answer: "I'm doing great! Thank you for asking. How about you?" },
  { question: "thank you", answer: "You're welcome! Glad I could help 😊" },
  { question: "thanks", answer: "You're welcome! Glad I could help 😊" },
  { question: "edit", answer: "You can edit your details from your account dashboard." },
  { question: "login", answer: "You can login using your registered email and password on the login page." }
];

// Basic NLP Similarity Function
function calculateSimilarity(text1, text2) {
  const words1 = text1.toLowerCase().split(/\s+/);
  const words2 = text2.toLowerCase().split(/\s+/);
  let matches = 0;

  words1.forEach(word => {
    if (words2.includes(word)) matches++;
  });

  return matches / Math.max(words1.length, words2.length);
}

function getReply(userMessage) {
  let bestScore = 0;
  let bestAnswer = "Thank you for your question. Our team will assist you shortly.";

  faqs.forEach(faq => {
    const score = calculateSimilarity(userMessage, faq.question);
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = faq.answer;
    }
  });

  // Minimum threshold
  if (bestScore > 0.15) {
    return bestAnswer;
  }

  return "Thank you for your question. Our team will assist you shortly.";
}

// ================== CHAT FUNCTIONS ==================
function addMessage(text, sender) {
  const chatBox = document.getElementById('chat-box');
  if (!chatBox) return;

  const div = document.createElement('div');
  div.className = sender === 'user' ? 'user-message' : 'bot-message';
  div.innerHTML = `<p>${text}</p>`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('user-input');
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  input.value = "";

  setTimeout(() => {
    const reply = getReply(text);
    addMessage(reply, 'bot');
  }, 600);
}

// File Upload
document.getElementById('plusBtn').addEventListener('click', () => {
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*,.pdf,.doc,.docx';
  
  fileInput.onchange = (e) => {
    if (e.target.files[0]) {
      addMessage(`📸 Attached: ${e.target.files[0].name}`, 'user');
      setTimeout(() => addMessage("✅ File received successfully.", 'bot'), 800);
    }
  };
  fileInput.click();
});

document.getElementById('user-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

window.onload = () => {
  setTimeout(() => {
    addMessage("Hello! How can I help you today?", 'bot');
  }, 600);
};