const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

function getQuote() {
    loading.style.display = "block";
    error.textContent = "";
    quoteText.textContent = "";
    authorText.textContent = "";

    fetch("https://zenquotes.io/api/random")
        .then(res => res.json())
        .then(data => {
            quoteText.textContent = `"${data[0].q}"`;
            authorText.textContent = `— ${data[0].a}`;
            loading.style.display = "none";
        })
        .catch(err => {
            loading.style.display = "none";
            error.textContent = "Failed to fetch quote. Please try again.";
            console.error(err);
        });
}
