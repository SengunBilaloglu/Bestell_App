function render() {
    let burgersRef = document.getElementById("burger-meals");
    burgersRef.innerHTML = "";
    let pizzasRef = document.getElementById("pizza-meals");
    pizzasRef.innerHTML = "";
    let saladsRef = document.getElementById("salad-meals");
    saladsRef.innerHTML = "";
    renderMeals();
}

function renderMeals() {
    for (let i = 0; i < myDishes.length; i++) {
        if (myDishes[i].categoryID == 1) {
            document.getElementById("burger-meals").innerHTML += getMealsTemplate(i);
        }
        else if (myDishes[i].categoryID == 2) {
            document.getElementById("pizza-meals").innerHTML += getMealsTemplate(i);
        }
        else if (myDishes[i].categoryID == 3) {
            document.getElementById("salad-meals").innerHTML += getMealsTemplate(i);
        }
        let mealNameRef = document.getElementById(`meal-name-${i}`);
        mealNameRef.innerHTML = myDishes[i].name;
        let mealDescriptionRef = document.getElementById(`meal-description-${i}`);
        mealDescriptionRef.innerHTML = myDishes[i].description;
        let mealPriceRef = document.getElementById(`meal-price-${i}`);
        mealPriceRef.innerHTML = myDishes[i].price.toString().replace(".", ",") + "€";
        let mealImgRef = document.getElementById(`meal-img-${i}`);
        mealImgRef.innerHTML = myDishes[i].img;
    }
}

function renderBasketItems() {
    let basketRef = document.getElementById("basket-items");
    basketRef.innerHTML = "";
    for (let i = 0; i < myOrders.length; i++) {
        basketRef.innerHTML += getBasketTemplate(i);
    }
    renderBasketDetails();
}

function renderBasketDetails() {
    for (let i = 0; i < myOrders.length; i++) {
        let amountId = document.getElementById(`dish-amount-${i}`);
        amountId.innerHTML = myOrders[i].amount;
        let dishNameId = document.getElementById(`dish-name-${i}`);
        dishNameId.innerHTML = myOrders[i].name;
        let quantityId = document.getElementById(`quantity-${i}`);
        quantityId.innerHTML = " " + myOrders[i].amount + " ";
        let priceId = document.getElementById(`price-${i}`);
        priceId.innerHTML = (myOrders[i].price * myOrders[i].amount)
            .toFixed(2).toString().replace(".", ",") + "€";
        if (myOrders[i].amount == 1) {
            hideMinusButton(i);
        } else {
            showMinusButton(i);
        }
    }
}

function renderBasketItemsDialog() {
    let basketRef = document.getElementById("basket-items-dialog");
    basketRef.innerHTML = "";
    for (let i = 0; i < myOrders.length; i++) {
        basketRef.innerHTML += getDialogBasketTemplate(i);
    }
    for (let i = 0; i < myOrders.length; i++) {
        let amountId = document.getElementById(`dish-amount-d${i}`);
        amountId.innerHTML = myOrders[i].amount;

        let dishNameId = document.getElementById(`dish-name-d${i}`);
        dishNameId.innerHTML = myOrders[i].name;

        let quantityId = document.getElementById(`quantity-d${i}`);
        quantityId.innerHTML = " " + myOrders[i].amount + " ";

        let priceId = document.getElementById(`price-d${i}`);
        priceId.innerHTML = (myOrders[i].price * myOrders[i].amount).toFixed(2).toString().replace(".", ",") + "€";

        if (myOrders[i].amount == 1) {
            hideMinusButtonDialog(i);
        } else {
            showMinusButtonDialog(i);
        }
    }
}

function increaseItemsAmount(indexNum) {
    myOrders[indexNum].amount++;
    let amountId = document.getElementById(`dish-amount-${indexNum}`);
    amountId.innerHTML = myOrders[indexNum].amount;
    let quantityId = document.getElementById(`quantity-${indexNum}`);
    quantityId.innerHTML = " " + myOrders[indexNum].amount + " ";
    let priceId = document.getElementById(`price-${indexNum}`);
    priceId.innerHTML = (myOrders[indexNum].price * myOrders[indexNum].amount).toFixed(2).toString().replace(".", ",") + "€";

    if (myOrders[indexNum].amount == 1) {
        hideMinusButton(indexNum);
    } else {
        showMinusButton(indexNum);
    }
    document.getElementById(`add-to-basket-${getDishIndex(indexNum)}`).innerHTML = "Added " + myOrders[indexNum].amount;
    setPrice();
}

function decreaseItemsAmount(indexNum) {
    myOrders[indexNum].amount--;
    let amountId = document.getElementById(`dish-amount-${indexNum}`);
    amountId.innerHTML = myOrders[indexNum].amount;
    let quantityId = document.getElementById(`quantity-${indexNum}`);
    quantityId.innerHTML = " " + myOrders[indexNum].amount + " ";
    let priceId = document.getElementById(`price-${indexNum}`);
    priceId.innerHTML = (myOrders[indexNum].price * myOrders[indexNum].amount).toFixed(2).toString().replace(".", ",") + "€";

    if (myOrders[indexNum].amount == 1) {
        hideMinusButton(indexNum);
    } else {
        showMinusButton(indexNum);
    }
    document.getElementById(`add-to-basket-${getDishIndex(indexNum)}`).innerHTML = "Added " + myOrders[indexNum].amount;
    setPrice();
}

function addItems(indexNum) {
    let basketRef = document.getElementById("basket-items");
    basketRef.innerHTML += getBasketTemplate(indexNum);
    let amountId = document.getElementById(`dish-amount-${indexNum}`);
    amountId.innerHTML = myOrders[indexNum].amount;
    let dishNameId = document.getElementById(`dish-name-${indexNum}`);
    dishNameId.innerHTML = myOrders[indexNum].name;
    let quantityId = document.getElementById(`quantity-${indexNum}`);
    quantityId.innerHTML = " " + myOrders[indexNum].amount + " ";
    let priceId = document.getElementById(`price-${indexNum}`);
    priceId.innerHTML = myOrders[indexNum].price.toString().replace(".", ",") + "€";

    if (myOrders[indexNum].amount == 1) {
        hideMinusButton(indexNum);
    } else {
        showMinusButton(indexNum);
    }
}

function addToBasket(index) {
    let indexNum = getOrderIndex(index);
    if (window.innerWidth >= 1440) {
        document.getElementById("basket-full").style.display = "flex";
        document.getElementById("basket-empty").style.display = "none";
    }
    else {
        document.getElementById("basket").style.display = "none";
    }
    if (indexNum == -1) {
        myOrders.push(
            {
                productId: myDishes[index].productId,
                name: myDishes[index].name,
                price: myDishes[index].price,
                amount: 1
            }
        );
        if (window.innerWidth >= 1440) {
            document.getElementById("basket-full").style.display = "flex";
            document.getElementById("basket-empty").style.display = "none";
        }
        else {
            document.getElementById("basket").style.display = "none";
        }
        indexNum = myOrders.length - 1;
        addItems(indexNum);
        document.getElementById(`add-to-basket-${index}`).innerHTML = "Added " + myOrders[indexNum].amount;
        document.getElementById("basket").style.display = "flex";
    } else {
        increaseItemsAmount(indexNum);
        document.getElementById(`add-to-basket-${index}`).innerHTML = "Added " + myOrders[indexNum].amount;
    }
    if (window.innerWidth >= 1440) {
        document.getElementById("basket-full").style.display = "flex";
        document.getElementById("basket-empty").style.display = "none";
        setPrice();
    }
    else {
        document.getElementById("basket").style.display = "none";
    }
}

function getOrderIndex(dishIndex) {
    let productIdDish = myDishes[dishIndex].productId;
    let indexOfOrders = myOrders.findIndex(order => order.productId === productIdDish);
    return indexOfOrders;
}

function getDishIndex(orderIndex) {
    let productIdOrder = myOrders[orderIndex].productId;
    let indexofDishes = myDishes.findIndex(order => order.productId === productIdOrder);
    return indexofDishes;
}

function calculateSubtotal() {
    let subTotal = 0;

    if (myOrders.length == 0) {
        subTotal = 0;
    } else {
        for (let i = 0; i < myOrders.length; i++) {
            subTotal += myOrders[i].price * myOrders[i].amount;
        }
    }
    return subTotal;
}

function calculateTotalPrice(subTotal) {
    let deliveryFee = 4.99;
    let totalPrice = subTotal + deliveryFee;
    return totalPrice;
}

function deleteOrder(orderIndex) {
    document.getElementById(`add-to-basket-${getDishIndex(orderIndex)}`).innerHTML = "Add to basket";
    myOrders.splice(orderIndex, 1);
    renderBasketItems();
    if (myOrders.length > 0) {
        setPrice();
    }
    else {
        document.getElementById("basket-full").style.display = "none";
        document.getElementById("basket-empty").style.display = "flex";
    }
    setPrice();
}

function setPrice() {
    document.getElementById("subtotal").innerHTML = calculateSubtotal().toFixed(2).toString().replace(".", ",") + "€";
    document.getElementById("total").innerHTML = calculateTotalPrice(calculateSubtotal()).toFixed(2).toString().replace(".", ",") + "€";
    document.getElementById("buy-now-price").innerHTML = "Buy now ( " + calculateTotalPrice(calculateSubtotal()).toFixed(2).toString().replace(".", ",") + "€ )";
}

function hideMinusButton(index) {
    document.getElementById(`minus-button-${index}`).style.display = "none";
    document.getElementById(`delete-button-${index}`).style.display = "flex";
    document.getElementById(`delete-button2-${index}`).style.display = "none";
}

function showMinusButton(index) {
    document.getElementById(`minus-button-${index}`).style.display = "flex";
    document.getElementById(`delete-button-${index}`).style.display = "none";
    document.getElementById(`delete-button2-${index}`).style.display = "flex";
}

const myDialog = document.getElementById("myDialog");
const closeDialog = document.getElementById("closeDialog");

closeDialog.addEventListener("click", () => {
    myDialog.close();
});

function orderCompleted() {
    if (dialogBasket.open) {
        dialogBasket.close();
    }
    document.getElementById("basket").style.display = "none";
    myOrders = [];
    clearAddButtons();
    renderBasketItems();
    myDialog.showModal();
}
function clearAddButtons() {
    for (let i = 0; i < myDishes.length; i++) {
        document.getElementById(`add-to-basket-${i}`).innerHTML = "Add to basket";
    }
}

window.addEventListener("resize", () => {
    if (window.innerWidth < 1440) {
        document.getElementById("basket").style.display = "none";
    } else {
        document.getElementById("basket").style.display = "flex";
        if (myOrders.length > 0) {
            document.getElementById("basket-full").style.display = "flex";
            document.getElementById("basket-empty").style.display = "none";
            setPrice();
        }
        else {
            document.getElementById("basket-full").style.display = "none";
            document.getElementById("basket-empty").style.display = "flex";
        }
    }
});

const dialogBasket = document.getElementById("dialog-basket");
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
function setPriceDialog() {
    document.getElementById("subtotal-dialog").innerHTML = calculateSubtotal().toFixed(2).toString().replace(".", ",") + "€";
    document.getElementById("total-dialog").innerHTML = calculateTotalPrice(calculateSubtotal()).toFixed(2).toString().replace(".", ",") + "€";
    document.getElementById("buy-now-price-dialog").innerHTML = "Buy now ( " + calculateTotalPrice(calculateSubtotal()).toFixed(2).toString().replace(".", ",") + "€ )";
}
function hideMinusButtonDialog(index) {
    document.getElementById(`minus-button-d${index}`).style.display = "none";
    document.getElementById(`delete-button-d${index}`).style.display = "flex";
    document.getElementById(`delete-button2-d${index}`).style.display = "none";
}

function showMinusButtonDialog(index) {
    document.getElementById(`minus-button-d${index}`).style.display = "flex";
    document.getElementById(`delete-button-d${index}`).style.display = "none";
    document.getElementById(`delete-button2-d${index}`).style.display = "flex";
}
function increaseItemsAmountDialog(indexNum) {
    myOrders[indexNum].amount++;
    let amountId = document.getElementById(`dish-amount-d${indexNum}`);
    amountId.innerHTML = myOrders[indexNum].amount;
    let quantityId = document.getElementById(`quantity-d${indexNum}`);
    quantityId.innerHTML = " " + myOrders[indexNum].amount + " ";
    let priceId = document.getElementById(`price-d${indexNum}`);
    priceId.innerHTML = (myOrders[indexNum].price * myOrders[indexNum].amount).toFixed(2).toString().replace(".", ",") + "€";

    if (myOrders[indexNum].amount == 1) {
        hideMinusButtonDialog(indexNum);
    } else {
        showMinusButtonDialog(indexNum);
    }
    renderBasketItemsDialog();
    setPriceDialog();
}

function decreaseItemsAmountDialog(indexNum) {
    myOrders[indexNum].amount--;
    let amountId = document.getElementById(`dish-amount-d${indexNum}`);
    amountId.innerHTML = myOrders[indexNum].amount;
    let quantityId = document.getElementById(`quantity-d${indexNum}`);
    quantityId.innerHTML = " " + myOrders[indexNum].amount + " ";
    let priceId = document.getElementById(`price-d${indexNum}`);
    priceId.innerHTML = (myOrders[indexNum].price * myOrders[indexNum].amount).toFixed(2).toString().replace(".", ",") + "€";

    if (myOrders[indexNum].amount == 1) {
        hideMinusButtonDialog(indexNum);
    } else {
        showMinusButtonDialog(indexNum);
    }
    renderBasketItemsDialog();
    setPriceDialog();
}
function deleteOrderDialog(orderIndex) {
    document.getElementById(`add-to-basket-${getDishIndex(orderIndex)}`).innerHTML = "Add to basket";
    myOrders.splice(orderIndex, 1);
    renderBasketItemsDialog();
    if (myOrders.length > 0) {
        setPriceDialog();
    }
    else {
        document.getElementById("dialog-basket-full").style.display = "none";
        document.getElementById("dialog-basket-empty").style.display = "flex";
    }
    setPriceDialog();
}