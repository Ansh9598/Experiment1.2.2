const products = [
    { name: "Wireless Headphones", price: 129.99, category: "electronics" },
    { name: "Bluetooth Speaker", price: 89.99, category: "electronics" },
    { name: "Cotton T-Shirt", price: 24.99, category: "clothing" },
    { name: "Denim Jeans", price: 59.99, category: "clothing" }
];

const productGrid = document.getElementById("productGrid");

function displayProducts(items) {
    productGrid.innerHTML = "";

    items.forEach(product => {
        productGrid.innerHTML += `
            <div class="card">
                <h2>${product.name}</h2>
                <p>$${product.price}</p>
                <span class="tag ${product.category}">
                    ${product.category}
                </span>
            </div>
        `;
    });
}

function filterProducts() {
    const selected = document.getElementById("category").value;

    if (selected === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            item => item.category === selected
        );
        displayProducts(filtered);
    }
}

// Load all products on page load
displayProducts(products);
