let products = [

{
name: "Shoes",
price: 1200,
image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
},

{
name: "Watch",
price: 900,
image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=300"
},

{
name: "Bag",
price: 700,
image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300"
},

{
name: "Headphones",
price: 1500,
image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300"
}

];

let cart = [];

let productBox = document.getElementById("products");

products.forEach((p, index) => {

productBox.innerHTML += `

<div class="card">

<img src="${p.image}" alt="${p.name}">

<h2>${p.name}</h2>

<p>₹${p.price}</p>

<button onclick="addCart(${index})">
Add to Cart
</button>

</div>

`;

});

function addCart(index) {

cart.push(products[index]);

document.getElementById("count").innerHTML = cart.length;

showCart();

}

function showCart() {

let box = document.getElementById("cartItems");

box.innerHTML = "";

let total = 0;

cart.forEach(item => {

box.innerHTML += `
<p>${item.name} - ₹${item.price}</p>
`;

total += item.price;

});

document.getElementById("total").innerHTML = total;

}

function openCart() {

document.getElementById("cart").scrollIntoView({
behavior: "smooth"
});

}

function checkout() {

if (cart.length === 0) {

alert("Cart is empty");

} else {

alert("Order placed successfully 🎉");

cart = [];

document.getElementById("count").innerHTML = 0;

showCart();

}

}