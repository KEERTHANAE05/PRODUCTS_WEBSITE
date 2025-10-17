
const container = document.getElementById("products-container");


function displayProducts(list) {
    container.innerHTML = "";
    list.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        div.onclick = () => gotoproductdetailspage(product.id);
        div.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3 class="price">₹${product.price}</h3>
            <h4>${"⭐".repeat(product.rating)}</h4>
            
        `;
        container.appendChild(div);
    });
}
function gotoproductdetailspage(id) {
    const selectedProduct = products.find(p => p.id === id);
    localStorage.setItem("selectedProduct", JSON.stringify(selectedProduct));
    window.location.href = "product_page.html";
}


function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name: product.name, price: product.price, img: product.img });
    localStorage.setItem('cart', JSON.stringify(cart));
    showToast("Added to cart 🛒");
}

function showToast(message) {
    const t = document.getElementById('toast');
    t.innerText = message;
    t.style.display = 'block';
    setTimeout(() => { t.style.display = 'none'; }, 2000);
}


function updateProducts() {
    const filterValue = document.getElementById('filter').value;
    const sortValue = document.getElementById('sort').value;

    let filtered = products;

    
    if (filterValue === 'below3500') filtered = products.filter(p => p.price < 3500);
    else if (filterValue === 'above4000') filtered = products.filter(p => p.price > 4000);

    // Sort
    if (sortValue === 'lowhigh') filtered.sort((a,b) => a.price - b.price);
    else if (sortValue === 'highlow') filtered.sort((a,b) => b.price - a.price);

    displayProducts(filtered);
}


updateProducts();