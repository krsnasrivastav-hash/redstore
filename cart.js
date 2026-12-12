let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(name, price, image) {
    let existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(name + " added to cart!");
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function updateQuantity(index, quantity) {
    if (quantity < 1) quantity = 1;
    cart[index].quantity = parseInt(quantity);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    let cartTable = document.getElementById('cart-table-body');
    if (!cartTable) return;
    
    cartTable.innerHTML = `
        <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Subtotal</th>
        </tr>
    `;
    
    let subtotal = 0;
    
    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        cartTable.innerHTML += `
            <tr>
                <td>
                    <div class="cart-info">
                        <img src="${item.image}">
                        <div>
                            <p>${item.name}</p>
                            <small>Price: $${item.price.toFixed(2)}</small><br>
                            <a href="#" onclick="removeFromCart(${index}); return false;">Remove</a>
                        </div>
                    </div>
                </td>
                <td><input type="number" value="${item.quantity}" onchange="updateQuantity(${index}, this.value)" min="1"></td>
                <td>$${itemTotal.toFixed(2)}</td>
            </tr>
        `;
    });
    
    let tax = subtotal * 0.10; // 10% tax rate
    let total = subtotal + tax;
    
    let subEl = document.getElementById('cart-subtotal');
    let taxEl = document.getElementById('cart-tax');
    let totEl = document.getElementById('cart-total');
    
    if(subEl) subEl.innerText = '$' + subtotal.toFixed(2);
    if(taxEl) taxEl.innerText = '$' + tax.toFixed(2);
    if(totEl) totEl.innerText = '$' + total.toFixed(2);
}

function renderBill() {
    let billTable = document.getElementById('bill-table');
    if (!billTable) return;
    
    let rows = `
        <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price</th>
        </tr>
    `;
    
    let subtotal = 0;
    cart.forEach(item => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        rows += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>$${itemTotal.toFixed(2)}</td>
            </tr>
        `;
    });
    
    billTable.innerHTML = rows;
    
    let tax = subtotal * 0.10;
    let total = subtotal + tax;
    
    let totalEl = document.getElementById('bill-total');
    if(totalEl) {
        totalEl.innerHTML = `Total Amount: $${total.toFixed(2)}`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    renderBill();
});
