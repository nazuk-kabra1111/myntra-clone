
// ==========================================
// 1. PRODUCT DATA
// ==========================================

const products = [
    {
        id: 1,
        brand: "Roadster",
        name: "Men Casual Cotton T-Shirt",
        price: 499,
        originalPrice: 999,
        discount: "50% OFF",
        rating: "4.2 ★",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 2,
        brand: "H&M",
        name: "Women Relaxed Fit Top",
        price: 699,
        originalPrice: 1299,
        discount: "46% OFF",
        rating: "4.4 ★",
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 3,
        brand: "HRX",
        name: "Men Sports Running T-Shirt",
        price: 599,
        originalPrice: 1199,
        discount: "50% OFF",
        rating: "4.1 ★",
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 4,
        brand: "DressBerry",
        name: "Women Printed Casual Dress",
        price: 899,
        originalPrice: 1799,
        discount: "50% OFF",
        rating: "4.3 ★",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 5,
        brand: "Puma",
        name: "Unisex Everyday Sneakers",
        price: 1499,
        originalPrice: 2999,
        discount: "50% OFF",
        rating: "4.5 ★",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 6,
        brand: "Anouk",
        name: "Women Printed Kurta",
        price: 799,
        originalPrice: 1599,
        discount: "50% OFF",
        rating: "4.2 ★",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 7,
        brand: "Levis",
        name: "Men Slim Fit Casual Shirt",
        price: 1199,
        originalPrice: 2399,
        discount: "50% OFF",
        rating: "4.3 ★",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 8,
        brand: "Tokyo Talkies",
        name: "Women Casual Top",
        price: 549,
        originalPrice: 1099,
        discount: "50% OFF",
        rating: "4.0 ★",
        image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=700&q=80"
    }
];


// ==========================================
// 2. VARIABLES
// ==========================================

let cart = [];

const productContainer = document.getElementById("productContainer");
const cartCount = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const toast = document.getElementById("toast");

const bagButton = document.getElementById("bagButton");
const mainContent = document.querySelector(".main-content");
const cartPage = document.getElementById("cartPage");
const cartItems = document.getElementById("cartItems");
const totalAmount = document.getElementById("totalAmount");
const backButton = document.getElementById("backButton");
const homeLogo = document.getElementById("homeLogo");


// ==========================================
// 3. DISPLAY PRODUCTS ON HOME PAGE
// ==========================================

function displayProducts(productList) {

    productContainer.innerHTML = "";

    productList.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <img class="product-image" src="${product.image}" alt="${product.name}">

            <div class="product-details">
                <h3 class="product-brand">${product.brand}</h3>

                <p class="product-name">${product.name}</p>

                <span class="product-rating">${product.rating}</span>

                <p class="product-price">
                    Rs. ${product.price}
                    <span class="original-price">Rs. ${product.originalPrice}</span>
                    <span class="discount">${product.discount}</span>
                </p>
            </div>

            <button class="add-to-cart" data-id="${product.id}">
                ADD TO CART
            </button>
        `;

        productContainer.appendChild(productCard);

    });

}


// ==========================================
// 4. UPDATE CART COUNTER
// ==========================================

function updateCartCount() {

    let count = 0;

    cart.forEach(function(product) {

        count = count + product.quantity;

    });

    cartCount.textContent = count;

}


// ==========================================
// 5. ADD PRODUCTS TO CART
// ==========================================

productContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-to-cart")) {

        const productId = Number(event.target.getAttribute("data-id"));

        const selectedProduct = products.find(function(product) {

            return product.id === productId;

        });

        const existingProduct = cart.find(function(product) {

            return product.id === productId;

        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                ...selectedProduct,
                quantity: 1
            });

        }

        updateCartCount();

        toast.textContent = selectedProduct.brand + " added to bag";

        toast.style.display = "block";

        setTimeout(function() {

            toast.style.display = "none";

        }, 1500);

    }

});


// ==========================================
// 6. DISPLAY SHOPPING CART
// ==========================================

function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<h3>Your shopping bag is empty!</h3>";

    }

    cart.forEach(function(product, index) {

        total = total + (product.price * product.quantity);

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="cart-item-details">

                <h3>${product.brand}</h3>

                <p>${product.name}</p>

                <p>Rs. ${product.price}</p>

                <div class="quantity-controls">

                    <button class="decrease-quantity" data-index="${index}">
                        -
                    </button>

                    <span>${product.quantity}</span>

                    <button class="increase-quantity" data-index="${index}">
                        +
                    </button>

                </div>

                <button class="remove-button" data-index="${index}">
                    REMOVE
                </button>

            </div>
        `;

        cartItems.appendChild(cartItem);

    });

    totalAmount.textContent = total;

}


// ==========================================
// 7. INCREASE, DECREASE AND REMOVE PRODUCTS
// ==========================================

cartItems.addEventListener("click", function(event) {

    const index = Number(event.target.getAttribute("data-index"));

    if (event.target.classList.contains("increase-quantity")) {

        cart[index].quantity++;

    }

    else if (event.target.classList.contains("decrease-quantity")) {

        cart[index].quantity--;

        if (cart[index].quantity === 0) {

            cart.splice(index, 1);

        }

    }

    else if (event.target.classList.contains("remove-button")) {

        cart.splice(index, 1);

    }

    else {

        return;

    }

    updateCartCount();

    displayCart();

});


// ==========================================
// 8. OPEN SHOPPING BAG
// ==========================================

bagButton.addEventListener("click", function(event) {

    event.preventDefault();

    mainContent.style.display = "none";

    cartPage.style.display = "block";

    displayCart();

});


// ==========================================
// 9. CONTINUE SHOPPING
// ==========================================

backButton.addEventListener("click", function() {

    cartPage.style.display = "none";

    mainContent.style.display = "block";

});


// ==========================================
// 10. CLICK LOGO TO RETURN HOME
// ==========================================

homeLogo.addEventListener("click", function(event) {

    event.preventDefault();

    cartPage.style.display = "none";

    mainContent.style.display = "block";

});


// ==========================================
// 11. SEARCH PRODUCTS
// ==========================================

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {

        return product.brand.toLowerCase().includes(searchText) ||
               product.name.toLowerCase().includes(searchText);

    });

    displayProducts(filteredProducts);

});


// ==========================================
// 12. SORT PRODUCTS BY PRICE
// ==========================================

sortSelect.addEventListener("change", function() {

    let sortedProducts = [...products];

    if (sortSelect.value === "low-to-high") {

        sortedProducts.sort(function(a, b) {

            return a.price - b.price;

        });

    }

    else if (sortSelect.value === "high-to-low") {

        sortedProducts.sort(function(a, b) {

            return b.price - a.price;

        });

    }

    displayProducts(sortedProducts);

});


// ==========================================
// 13. DISPLAY PRODUCTS WHEN PAGE LOADS
// ==========================================

displayProducts(products);
