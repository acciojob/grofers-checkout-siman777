const totalPriceButton = document.createElement("button");
totalPriceButton.append("Get Total Price");
document.body.appendChild(totalPriceButton);

const groceryTable = document.querySelector("table");
const totalRow = document.createElement("tr");
const info = document.createElement("td");
info.textContent="Total price of all items: ";
const totalCell = document.createElement("td");
totalRow.append(info,totalCell);
groceryTable.appendChild(totalRow);


 const priceCells = groceryTable.querySelectorAll(".price");
  let totalPrice = 0;

priceCells.forEach((priceCell) => {
    const itemPrice = Number(priceCell.textContent.trim());
    totalPrice += itemPrice;
});
totalCell.textContent=totalPrice;

const displayTotalPrice = (event) => {
  event.preventDefault();

  const priceCells = groceryTable.querySelectorAll(".price");
  let totalPrice = 0;

  priceCells.forEach((priceCell) => {
    const itemPrice = Number(priceCell.textContent.trim());
    totalPrice += itemPrice;
  });

  totalCell.textContent = totalPrice;
};

totalPriceButton.addEventListener("click", displayTotalPrice);