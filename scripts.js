
// ==========================================
// CAMPUSSWAP - PLMUN STUDENT MARKETPLACE
// Complete JavaScript Functions
// ==========================================

const EMAIL_DOMAIN = "@plmun.edu.ph";

// SAFE LOCAL STORAGE
function getSavedData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}

let currentUser = getSavedData("campusCurrentUser", null);
let users = getSavedData("campusUsers", []);

let products = getSavedData("campusProducts", [
    {
        id: "demo1",
        name: "Basic Mathematics Book",
        category: "Books",
        type: "Sell",
        price: 150,
        description: "Good condition mathematics book.",
        seller: "CampusSwap Student",
        sellerEmail: "student@plmun.edu.ph"
    },
    {
        id: "demo2",
        name: "School Backpack",
        category: "Bags",
        type: "Exchange",
        price: 0,
        description: "Looking to exchange for another school item.",
        seller: "CampusSwap Student",
        sellerEmail: "student@plmun.edu.ph"
    }
]);

function saveData() {
    localStorage.setItem("campusCurrentUser", JSON.stringify(currentUser));
    localStorage.setItem("campusUsers", JSON.stringify(users));
    localStorage.setItem("campusProducts", JSON.stringify(products));
}

// TOAST MESSAGE
function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// MODALS
function showLogin() {
    closeModals();
    document.getElementById("loginModal").classList.add("active");
}

function showRegister() {
    closeModals();
    document.getElementById("registerModal").classList.add("active");
}

function showPostModal() {
    if (!currentUser) {
        showToast("Please login first.");
        showLogin();
        return;
    }

    closeModals();
    document.getElementById("postModal").classList.add("active");
}

function closeModals() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.classList.remove("active");
    });
}

// REGISTER
function registerUser(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const studentNumber = document.getElementById("studentNumber").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    if (!email.endsWith(EMAIL_DOMAIN)) {
        showToast("Please use your official PLMun email.");
        return;
    }

    if (users.some(user => user.email === email)) {
        showToast("This email is already registered.");
        return;
    }

    if (users.some(user => user.studentNumber === studentNumber)) {
        showToast("This student number is already registered.");
        return;
    }

    const newUser = {
        name,
        studentNumber,
        email,
        password
    };

    users.push(newUser);
    currentUser = newUser;

    saveData();

    document.getElementById("registerForm").reset();

    closeModals();
    updateNavigation();
    displayProducts();

    showToast("Account created successfully!");
}

// LOGIN
function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    if (!email.endsWith(EMAIL_DOMAIN)) {
        showToast("Please use your PLMun email.");
        return;
    }

    const user = users.find(user =>
        user.email === email && user.password === password
    );

    if (!user) {
        showToast("Incorrect email or password.");
        return;
    }

    currentUser = user;

    saveData();

    document.getElementById("loginForm").reset();

    closeModals();
    updateNavigation();
    displayProducts();

    showToast("Welcome back, " + user.name + "!");
}

// LOGOUT
function logoutUser() {
    currentUser = null;

    saveData();
    updateNavigation();
    displayProducts();

    showToast("You have logged out.");
}

// NAVIGATION BUTTONS
function updateNavigation() {
    const navButtons = document.querySelector(".nav-buttons");

    if (!navButtons) return;

    if (currentUser) {
        navButtons.innerHTML = `
            <span class="welcome-user">
                Hi, ${escapeHTML(currentUser.name)}
            </span>
            <button class="btn-outline" onclick="logoutUser()">
                Logout
            </button>
            <button class="btn-primary" onclick="showPostModal()">
                Post an Item
            </button>
        `;
    } else {
        navButtons.innerHTML = `
            <button class="btn-outline" onclick="showLogin()">
                Login
            </button>
            <button class="btn-primary" onclick="showRegister()">
                Sign Up
            </button>
        `;
    }
}

// POST ITEM ACCESS
function requireLogin() {
    if (!currentUser) {
        showToast("Please login to post an item.");
        showLogin();
        return;
    }

    showPostModal();
}

// PUBLISH PRODUCT
function publishProduct(event) {
    event.preventDefault();

    if (!currentUser) {
        showToast("Please login first.");
        closeModals();
        showLogin();
        return;
    }

    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const type = document.getElementById("productType").value;
    const price = Number(document.getElementById("productPrice").value);
    const description = document.getElementById("productDescription").value.trim();

    if (!name || !description || price < 0 || !Number.isFinite(price)) {
        showToast("Please complete all item details.");
        return;
    }

    const newProduct = {
        id: "item" + Date.now(),
        name,
        category,
        type,
        price,
        description,
        seller: currentUser.name,
        sellerEmail: currentUser.email
    };

    products.unshift(newProduct);

    saveData();

    document.getElementById("postForm").reset();

    closeModals();
    displayProducts();

    showToast("Your item has been published!");
}

// HTML SAFE TEXT
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

// DISPLAY PRODUCTS
function displayProducts() {
    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            (product.name || "").toLowerCase().includes(searchText) ||
            (product.description || "").toLowerCase().includes(searchText) ||
            (product.category || "").toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <p class="empty-message">
                No products found. Try another search.
            </p>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("article");

        card.className = "product-card";

        const priceText = Number(product.price) === 0
            ? "FREE"
            : "₱" + Number(product.price).toLocaleString("en-PH");

        card.innerHTML = `
            <div class="product-info">
                <span class="tag">${escapeHTML(product.category)}</span>

                <h3>${escapeHTML(product.name)}</h3>

                <p>${escapeHTML(product.description)}</p>

                <p><strong>Type:</strong> ${escapeHTML(product.type)}</p>

                <p><strong>Price:</strong> ${priceText}</p>

                <p><strong>Seller:</strong> ${escapeHTML(product.seller)}</p>

                <button
                    class="btn-primary"
                    onclick="contactSeller('${escapeHTML(product.id)}')">
                    Contact Seller
                </button>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// CONTACT SELLER
function contactSeller(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) {
        showToast("Product not found.");
        return;
    }

    if (!currentUser) {
        showToast("Please login to contact the seller.");
        showLogin();
        return;
    }

    if (currentUser.email === product.sellerEmail) {
        showToast("This is your own listing.");
        return;
    }

    const email = product.sellerEmail;

    if (!email) {
        showToast("Seller contact information is unavailable.");
        return;
    }

    const subject = encodeURIComponent("CampusSwap Inquiry: " + product.name);
    const body = encodeURIComponent(
        "Hello " + product.seller + ",\n\n" +
        "I am interested in your item: " + product.name + ".\n\n" +
        "Thank you!"
    );

    window.location.href =
        "mailto:" + email + "?subject=" + subject + "&body=" + body;
}

// INITIALIZE WEBSITE
document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("registerForm")
        .addEventListener("submit", registerUser);

    document.getElementById("loginForm")
        .addEventListener("submit", loginUser);

    document.getElementById("postForm")
        .addEventListener("submit", publishProduct);

    updateNavigation();
    displayProducts();

});
 
// MAKE FUNCTIONS AVAILABLE TO HTML BUTTONS
window.showLogin = showLogin;
window.showRegister = showRegister;
window.showPostModal = showPostModal;
window.closeModals = closeModals;
window.requireLogin = requireLogin;
window.displayProducts = displayProducts;
window.contactSeller = contactSeller;
window.logoutUser = logoutUser;
window.addEventListener("load", function () {
    alert("CampusSwap JavaScript is working!");
});
