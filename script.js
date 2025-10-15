document.getElementById("fetchBtn").addEventListener("click", getPrice);

async function getPrice() {
  const coin = document.getElementById("coinInput").value.toLowerCase().trim();
  const currency = document.getElementById("currency").value;
  const priceElement = document.getElementById("price");
  const status = document.getElementById("status");

 
  status.textContent = "";
  priceElement.textContent = "-";

  if (coin === "") {
    status.textContent = "⚠️ Please enter a coin name!";
    return;
  }

  status.textContent = "Fetching price...";

  try {
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=${currency}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data[coin] || !data[coin][currency]) {
      status.textContent = "❌ Coin not found. Try again!";
      return;
    }

    const price = data[coin][currency];
    priceElement.textContent = `${price} ${currency.toUpperCase()}`;
    status.textContent = "✅ Successfully fetched!";
  } catch (error) {
    status.textContent = "⚠️ Error fetching data!";
  }
}
