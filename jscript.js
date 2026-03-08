let cart = [];
const menuData = [
    { id: 1, name: "Spaghetti", price: "₱45" },
    { id: 2, name: "Egg Sandwich", price: "₱25" },
    { id: 3, name: "Fried Chicken", price: "₱60" }
];

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    if(id === 'menu-screen') renderMenu();
    if(id === 'cart-screen') renderCart();
    if(id === 'history-screen') renderHistory();
    if(id === 'about-screen') updateAboutDisplay();
}

function renderMenu() {
    const container = document.getElementById('menu-list');
    container.innerHTML = "";
    menuData.forEach(item => {
        const div = document.createElement('div');
        div.className = "menu-item";
        div.innerHTML = `<span>${item.name} — ${item.price}</span> <button onclick="addToCart(${item.id})" style="border:2px solid #000; background:#fff; padding:5px 10px; font-weight:bold; cursor:pointer;">+ ADD</button>`;
        container.appendChild(div);
    });
}

function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    cart.push(item);
    document.getElementById('cart-count').innerText = cart.length;
    alert(item.name + " added to tray!");
}

function renderCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = cart.length ? "" : "Tray is empty.";
    let total = 0;
    cart.forEach((item, index) => {
        total += parseInt(item.price.replace('₱',''));
        const div = document.createElement('div');
        div.className = "cart-row";
        div.innerHTML = `<span>${item.name}</span> <span>${item.price} <button onclick="removeFromCart(${index})" style="color:red; border:none; background:none; cursor:pointer; font-weight:bold;">×</button></span>`;
        container.appendChild(div);
    });
    document.getElementById('cart-total').innerText = `₱${total}`;
}

function removeFromCart(i) {
    cart.splice(i, 1);
    renderCart();
    document.getElementById('cart-count').innerText = cart.length;
}

function checkout() {
    const name = document.getElementById('student-name').value.trim();
    if(!cart.length || !name) return alert("Enter name and add items!");
    const order = {
        id: Date.now(),
        customer: name,
        items: cart.map(i => i.name).join(", "),
        total: document.getElementById('cart-total').innerText,
        time: new Date().toLocaleString()
    };
    const history = JSON.parse(localStorage.getItem('orderHistory')) || [];
    history.push(order);
    localStorage.setItem('orderHistory', JSON.stringify(history));
    alert("Order Success!");
    cart = [];
    document.getElementById('student-name').value = "";
    document.getElementById('cart-count').innerText = "0";
    showScreen('home-screen');
}

function renderHistory() {
    const container = document.getElementById('history-list');
    const history = JSON.parse(localStorage.getItem('orderHistory')) || [];
    container.innerHTML = history.length ? "" : "No records.";
    history.reverse().forEach(item => {
        const div = document.createElement('div');
        div.className = "history-card";
        div.innerHTML = `<strong>${item.customer}</strong><br><small>${item.items}</small><div style="display:flex; justify-content:space-between; margin-top:8px;"><strong>${item.total}</strong> <span>${item.time}</span></div>`;
        container.appendChild(div);
    });
}

function saveSettings() {
    const data = {
        name: document.getElementById('edit-name').value,
        location: document.getElementById('edit-loc').value,
        hours: document.getElementById('edit-hours').value
    };
    localStorage.setItem('canteenSettings', JSON.stringify(data));
    updateAboutDisplay();
    alert("Settings Saved!");
    showScreen('home-screen');
}

function updateAboutDisplay() {
    const data = JSON.parse(localStorage.getItem('canteenSettings')) || { name: "Sel's Canteen", location: "PHINMA UI", hours: "8AM-5PM" };
    document.getElementById('welcome-text').innerText = `Welcome to ${data.name}`;
    document.getElementById('display-name').innerText = data.name;
    document.getElementById('display-loc').innerText = data.location;
    document.getElementById('display-hours').innerText = data.hours;
    
    document.getElementById('edit-name').value = data.name;
    document.getElementById('edit-loc').value = data.location;
    document.getElementById('edit-hours').value = data.hours;
}

function clearHistory() { if(confirm("Clear All Records?")) { localStorage.removeItem('orderHistory'); renderHistory(); } }

window.onload = () => {
    updateAboutDisplay();
    renderMenu();
};