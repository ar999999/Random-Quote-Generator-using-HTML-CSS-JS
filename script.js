const quotes = [
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay"
  },
  {
    text: "Life is 10% what happens to us and 90% how we react to it.",
    author: "Charles R. Swindoll"
  },
  {
    text: "Your time is limited, so don’t waste it living someone else’s life.",
    author: "Steve Jobs"
  },
  {
    text: "You miss 100% of the shots you don’t take.",
    author: "Wayne Gretzky"
  },
  {
    text: "If you can dream it, you can do it.",
    author: "Walt Disney"
  }
];

const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  const quote = quotes[random];

  // Animate out
  quoteText.style.opacity = 0;
  quoteAuthor.style.opacity = 0;

  setTimeout(() => {
    quoteText.textContent = `"${quote.text}"`;
    quoteAuthor.textContent = `— ${quote.author}`;

    // Animate in
    quoteText.style.opacity = 1;
    quoteAuthor.style.opacity = 1;
  }, 300);
}

function copyQuote() {
  const textToCopy = `${quoteText.textContent} ${quoteAuthor.textContent}`;
  navigator.clipboard.writeText(textToCopy).then(() => {
    alert("Quote copied to clipboard!");
  });
}

function tweetQuote() {
  const tweetText = encodeURIComponent(`${quoteText.textContent} ${quoteAuthor.textContent}`);
  const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;
  window.open(tweetUrl, "_blank");
}

// Load initial quote
window.onload = newQuote;
