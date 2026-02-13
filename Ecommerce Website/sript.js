function addToCart(productName, price){

    let qtyInput = event.target.parentElement.querySelector("input");
    let qty = parseInt(qtyInput.value);

    if(qty < 1){
        alert("Please select quantity");
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: productName,
        price: price,
        quantity: qty
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
}
