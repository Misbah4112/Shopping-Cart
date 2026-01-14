let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
async function fetchProducts() {
    const result = await fetch("https://dummyjson.com/products?limit=12");
    const data = await result.json();
const container = document.getElementById('products');
container.innerHTML = "";
data.products.forEach(product => {
    container.innerHTML += `
    <div style ="border:1px solid black; padding:20px; width:200px;">
<img src ="${product.thumbnail}" width = 100%>
<h4>${product.title}</h4>
<p>Price: $${product.price}</p>
<button onclick="addToCart(${product.id},'${product.title}',${product.price})">Add to Cart</button>
    </div>
    `;

});
}

function addToCart(id, title, price) {
const item = cart.find(i => i.id === id);
if (item) {
    item.quantity += 1;
} else {
    cart.push({ id, title, price, quantity: 1 });
}
savecart();
displayCart();

}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    savecart();
    displayCart();

}

function updateQuantity(id, newQty) {
const item = cart.find(i => i.id === id);
item.quantity = parseInt(newQty);
savecart();
displayCart();

}

function savecart() {
sessionStorage.setItem('cart', JSON.stringify(cart));

}
function displayCart() {
const div = document.getElementById('cart');
if(cart.length === 0){
    div.innerHTML = "<p>Cart is empty</p>";
    return;
}

div.innerHTML = `<table border="1" cellpadding="5" >
<tr>
<th>Name</th>
<th>Price</th>
<th>Quantity</th>
<th>Total</th>
<th>Actions</th>
</tr>
${cart.map(item => `
<tr>
<td>${item.title}</td>
<td>$${item.price}</td>
<td>
<input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value )">
</td>
<td>$${(item.price * item.quantity).toFixed(2)}</td>
<td>
<button onclick="removeFromCart(${item.id})">Remove</button>
</td>
</tr>
`).join("")}
</table>
`;
}

fetchProducts();
displayCart();