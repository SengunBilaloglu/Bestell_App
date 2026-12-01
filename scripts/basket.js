const closeBasket = document.getElementById("closeBasket");
const dialogBasketFull = document.getElementById("dialog-basket-full");
const dialogBasketEmpty = document.getElementById("dialog-basket-empty");

closeBasket.addEventListener("click", () => {
    dialogBasket.close();
});

function openBasket() {
    dialogBasket.showModal();
    if (myOrders.length > 0) {
        dialogBasketFull.style.display = "flex";
        dialogBasketEmpty.style.display = "none";
        setPriceDialog();
        renderBasketItemsDialog();
    }
    else {
        dialogBasketEmpty.style.display = "flex";
        dialogBasketFull.style.display = "none";
    }
}

