const quote = document.getElementById("quote");

const author = document.getElementById("author");

const loading = document.getElementById("loading");

const error = document.getElementById("error");

const newQuoteBtn = document.getElementById("newQuote");

const copyQuoteBtn = document.getElementById("copyQuote");

const apiURL = "https://dummyjson.com/quotes/random";

async function getQuote() {
    loading.style.display = "block";

    error.innerText = "";

    quote.innerText = "";

    author.innerText = "";
     try{
        const response = await fetch(apiURL);

        if(!response.ok){
            throw new Error("Failed to Fetch");
        }

        const data = await response.json();

        quote.innerText = `"${data.quote}"`;

         author.innerText = `"${data.author}"`;
     }

     catch(err){
        error.innerText = "Unable to load quote"
     }

     finally{
        loading.style.display = "none"
     }
}

newQuoteBtn.addEventListener("click",getQuote);

copyQuoteBtn.addEventListener("click",()=>{
    navigator.clipboard.writeText(
        `${quote.innerText}
        ${author.innerText}`
    );

    copyQuoteBtn.innerText="Copied!";

    setTimeout(()=>{
       copyQuoteBtn.innerText="Copy Quote" ;
    },2000);
});

getQuote();

