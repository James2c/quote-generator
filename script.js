const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");

async function getQuote() {
    try {
        const response = await fetch("https://api.quotable.io/random");
        const data = await response.json();
        quoteEl.textContent = `"${data.content}"`;
        authorEl.textContent = `- ${data.author}`;
    } catch (error) {
        quoteEl.textContent = "Oops! Could not fetch a quote.";
        authorEl.textContent = "";
        console.error("Error fetching quote:", error);
    }
}

// Load a quote when the page starts
getQuote();

// Load a new quote when button is clicked
newQuoteBtn.addEventListener("click", getQuote);
