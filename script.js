
let allProducts = []
let carts = []

async function getProducts() {
    try {
        document.getElementById('productsGrid').innerHTML = `<div>Loading Products</div>`;

        let products = await fetch("https://dummyjson.com/products")
        let data = await products.json()
        allProducts = data.products

        displayProducts(allProducts)

    } catch (error) {
        console.log(error)
        document.getElementById('productsGrid').innerHTML = `<div>Loading Products</div>`;
    }
}

// updates the ui of products
function displayProducts(products) {
    let grid = document.getElementById('productsGrid')

    let cardHtml = products.map((product) => {
        return `
               <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                    <img src="${product.thumbnail}" alt="${product.title}" 
                         class="w-full h-48 object-cover cursor-pointer"
                         onclick="viewProductDetails(${product.id})">
                    <div class="p-4">
                        <h3 class="font-semibold text-lg cursor-pointer hover:text-blue-600"
                            onclick="viewProductDetails(${product.id})">
                            ${product.title}
                        </h3>
                        <p class="text-gray-600 text-sm">${product.category}</p>
                        <div class="flex justify-between items-center mt-2">
                            <span class="text-2xl font-bold text-blue-600">$${product.price}</span>
                            <span class="text-sm">⭐ ${product.rating}</span>
                        </div>
                        <button onclick="addToCart(${product.id})" 
                                class="w-full mt-3 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
        `
    })

    grid.innerHTML = cardHtml.join('')
}

function searchProducts() {
    let searchText = document.getElementById('searchInput').value.trim().toLowerCase()

    let filteredProducts = allProducts.filter(product => {
        return product.title.toLowerCase().includes(searchText) || product.category.toLowerCase().includes(searchText)
    })

    displayProducts(filteredProducts)
}

document.getElementById('searchInput').addEventListener('input', searchProducts)

async function viewProductDetails(productId) {
    try {
        let response = await fetch(`https://dummyjson.com/products/${productId}`)
        let product = await response.json()

        let modalContent = document.getElementById('modalContent')
        modalContent.innerHTML = `
            <div class="flex flex-col md:flex-row gap-6">
                    <img src="${product.thumbnail}" class="w-full md:w-64 h-64 object-contain">
                    <div class="flex-1">
                        <h2 class="text-2xl font-bold">${product.title}</h2>
                        <p class="text-gray-600 mt-1">${product.category}</p>
                        <p class="text-3xl font-bold text-blue-600 mt-2">$${product.price}</p>
                        <p class="text-sm text-gray-500 mt-1">⭐ ${product.rating} | 📦 Stock: ${product.stock}</p>
                        <p class="mt-4 text-gray-700">${product.description}</p>
                        <button onclick="addToCartAndClose(${product.id})" 
                                class="mt-4 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
        `;

        document.getElementById('productModal').classList.remove('hidden')
        document.getElementById('productModal').classList.add('flex')
    } catch (error) {
        alert("Could not find product")
    }
}

function closeProductModal() {
    let modal = document.getElementById("productModal")

    modal.classList.remove('flex')
    modal.classList.add('hidden')
}

function addToCart(productId) {
    let product = allProducts.find(p => p.id === productId)

    let existing = carts.find(p => p.id === productId)
    if (existing) {
        existing.qauntity += 1
    } else {
        let item = {
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            qauntity: 1
        }
        carts.push(item)
    }

    updateCartDisplay()
}

document.getElementById('closeModalBtn').addEventListener('click', closeProductModal);

function updateCartDisplay() {
    let itemCount = carts.reduce((count, item) => count + item.qauntity, 0)
    document.getElementById('cartCount').innerText = itemCount

    console.log(carts)

    let cartContent = document.getElementById('cartContent')

    if (carts.length === 0) {
        cartContent.innerHTML = `<p class="text-gray-600">Your cart is empty</p>`
        document.getElementById('cartTotal').textContent = '$0.00';
        return
    }

    let cartItemsHtml = carts.map(item => {
        return `
        <div class="flex items-center gap-4 border-b pb-4">
                    <img src="${item.thumbnail}" class="w-16 h-16 object-cover rounded">
                    <div class="flex-1">
                        <h3 class="font-semibold">${item.title}</h3>
                        <p class="text-blue-600">$${item.price}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="updateQuantity(${item.id}, ${item.qauntity - 1})" 
                                class="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300">-</button>
                        <span class="w-8 text-center">${item.qauntity}</span>
                        <button onclick="updateQuantity(${item.id}, ${item.qauntity + 1})" 
                                class="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300">+</button>
                    </div>
                    <button onclick="removeFromCart(${item.id})" 
                            class="text-red-500 hover:text-red-700">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
        `
    })

    cartContent.innerHTML = `<div class="space-y-4">${cartItemsHtml.join('')}</div>`;
    document.getElementById('cartTotal').textContent = `$${calculateTotal().toFixed(2)}`;
}

function updateQuantity(productId, quantity) {
    let item = carts.find(p => p.id === productId)
    if (!item) return
    if (quantity <= 0) {
    removeFromCart(productId);
    return;
}

item.qauntity = quantity;
    updateCartDisplay()
}

document.getElementById('cartBtn').addEventListener('click', openCartModal);
document.getElementById('closeCartBtn').addEventListener('click', closeCartModal);

function openCartModal() {
    document.getElementById('cartModal').classList.remove('hidden');
    document.getElementById('cartModal').classList.add('flex');
}

function closeCartModal() {
    document.getElementById('cartModal').classList.add('hidden');
    document.getElementById('cartModal').classList.remove('flex');
}

// Add to cart from product details and close modal
function addToCartAndClose(productId) {
    addToCart(productId);
    closeProductModal();
}


// Delete item from cart
function removeFromCart(productId) {
    carts = carts.filter(item => item.id !== productId);

    updateCartDisplay();
}


// Calculate total sum of products in cart
function calculateTotal() {
    return carts.reduce((total, item) => {
        return total + (item.price * item.qauntity);
    }, 0);
}


// Checkout function
function checkout() {

    // Check if cart is empty
    if (carts.length === 0) {
        alert("Your cart is empty");
        return;
    }

    // Get total item count
    let totalItems = carts.reduce((count, item) => {
        return count + item.qauntity;
    }, 0);

    // Get total price
    let totalPrice = calculateTotal();

    // Display result
    alert(
        `Total items: ${totalItems}\nTotal price: $${totalPrice.toFixed(2)}`
    );

    // Empty cart
    carts = [];

    // Update display
    updateCartDisplay();

    // Close modal
    closeCartModal();
}


// Checkout button click event
document.getElementById("checkoutBtn")
.addEventListener("click", checkout);

getProducts()