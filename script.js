let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productName = 'Product', price = 0) {
    const item = 
    {
        name: productName,
        price: price,
        id: Date.now(),
        quantity: 1
    };
    
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${productName} added to cart! Price: KES ${price}`);
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cart.length;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    updateCartCount();
    
    const greeting = document.getElementById("greeting");
    const date = document.getElementById("date");
    if (greeting && date) {
        const h = new Date().getHours();
        greeting.textContent = h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening";
        date.textContent = new Date().toDateString();
    }
    
    const toggle = document.getElementById("themeToggle");
    if (toggle) {
        toggle.onclick = () => document.body.classList.toggle("dark");
    }
    
    const form = document.getElementById("contactForm");
    if (form) {
        form.onsubmit = e => {
            if (!document.getElementById("email").value.includes("@")) {
                alert("Invalid email");
                e.preventDefault();
            }
        }
    }
});