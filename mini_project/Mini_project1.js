const coin = document.getElementById("coin");
coin.addEventListener("click", () => {
  const isHeads = Math.random() < 0.5;
  coin.src = isHeads ? "heads.svg" : "tails.svg";
});
function flipCoin() {
  const coin = document.getElementById("coin");
  const isHeads = Math.random() < 0.5;
  coin.src = isHeads ? "heads.svg" : "tails.svg";
}




