let cartCount = 0;

function addToCart() {

    cartCount++;

    document.getElementById("cart-count").innerText = cartCount;

    alert("Product added to cart!");
}

function contactShop() {

    alert(
        "Thank you for contacting Elegance Fashion Store!"
    );
}