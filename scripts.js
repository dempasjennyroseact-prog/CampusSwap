
// ==========================================
// CAMPUSSWAP - PLMUN STUDENT MARKETPLACE
// JavaScript Functions
// ==========================================

const EMAIL_DOMAIN = "@plmun.edu.ph";

let currentUser = JSON.parse(localStorage.getItem("campusCurrentUser")) || null;

let users = JSON.parse(localStorage.getItem("campusUsers")) || [];
    
let products = JSON.parse(localStorage.getItem("campusProducts")) || [
    {
        id: 1,
        name: "Introduction to Programming Book",
        category: "Books",
        type: "Sell",
        price: 150,
        description: "Pre-loved programming book in good condition.",
        owner: "Sample PLMun Student",
        emoji: "📘"
    },
    {
        id: 2,
        name: "School Backpack",
        category: "Bags",
        type: "Exchange",
        price: 0,
        description: "Still usable backpack. Open for exchange.",
        owner: "Sample PLMun Student",
        emoji: "🎒"
    },
    {
        id: 3,
        name: "Yellow Pad and Pens",
        category: "School Supplies",
        type: "Donate",
        price: 0,
        description: "Extra school supplies available for donation.",
        owner: "Sample PLMun Student",
        emoji: "✏️"
    }
];

function saveUsers() {
    localStorage.setItem("campusUsers", JSON.stringify(users));
}

function saveProducts() {
    localStorage.setItem("campusProducts", JSON.stringify(products));
}

function saveCurrentUser() {
    localStorage.setItem("campusCurrentUser", JSON.stringify(currentUser));
}

// ==========================================
// NOTIFICATION
// ==========================================

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// ==========================================
// MODAL FUNCTIONS
// ==========================================

function closeModals() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.classList.remove("active");
    });
}

function showLogin() {
    closeModals();
    document.getElementById("loginModal").classList.add("active");
}

function showRegister() {
    closeModals();
    document.getElementById("registerModal").classList.add("active");
}

function showPostModal() {
    closeModals();
    document.getElementById("postModal").classList.add("active");
}

function requireLogin() {
    if (!currentUser) {
        showToast("Please login first to post an item.");
        showLogin();
        return;
    }

    showPostModal();
}

// Close modal when clicking outside
document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            closeModals();
        }
    });
});

// ==========================================
// STUDENT REGISTRATION
// ==========================================

document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const studentNumber = document.getElementById("studentNumber").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    if (!email.endsWith(EMAIL_DOMAIN)) {
        showToast("Please use your official PLMun email address.");
        return;
    }

    if (users.some(user => user.email === email)) {
        showToast("This email is already registered.");
        return;
    }

    if (users.some(user => user.studentNumber === studentNumber)) {
        showToast("Student number is already registered.");
        return;
    }

    const newUser = {
        id: Date.now(),
        name: name,
        studentNumber: studentNumber,
        email: email,
        password: password
    };

    users.push(newUser);
    saveUsers();

    currentUser = {
        id: newUser.id,
        name: newUser.name,
        studentNumber: newUser.studentNumber,
        email: newUser.email
    };

    saveCurrentUser();

    document.getElementById("registerForm").reset();

    closeModals();

    showToast("Registration successful! Welcome to CampusSwap.");

    updateNavigation();
});

// ==========================================
// STUDENT LOGIN
// ==========================================

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    if (!email.endsWith(EMAIL_DOMAIN)) {
        showToast("Only PLMun email addresses are allowed.");
        return;
    }

    const user = users.find(user =>
        user.email === email && user.password === password
    );

    if (!user) {
        showToast("Incorrect email or password.");
        return;
    }

    currentUser = {
        id: user.id,
        name: user.name,
        studentNumber: user.studentNumber,
        email: user.email
    };

    saveCurrentUser();

    document.getElementById("loginForm").reset();

    closeModals();

    showToast("Welcome back, " + currentUser.name + "!");

    updateNavigation();
});

// ==========================================
// LOGOUT
// ==========================================

function logout() {
    currentUser = null;

    localStorage.removeItem("campusCurrentUser");

    updateNavigation();

    showToast("You have successfully logged out.");
}

// ==========================================
// NAVIGATION UPDATE
// ==========================================

function updateNavigation() {
    const navButtons = document.querySelector(".nav-buttons");

    if (!navButtons) return;

    if (currentUser) {
        navButtons.innerHTML = `
            <span class="welcome-user">
                Hi, ${escapeHTML(currentUser.name.split(" ")[0])}!
            </span>
            <button class="btn-primary" onclick="requireLogin()">
                Post Item
            </button>
            <button class="btn-outline" onclick="logout()">
                Logout
            </button>
        `;
    } else {
        navButtons.innerHTML = `
            <button class="btn-outline" onclick="showLogin()">Login</button>
            <button class="btn-primary" onclick="showRegister()">Sign Up</button>
        `;
    }
}

// ==========================================
// POST SCHOOL SUPPLIES
// ==========================================

document.getElementById("postForm").addEventListener("submit", function(event) {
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

    if (!name || !description || !Number.isFinite(price) || price < 0) {
        showToast("Please enter valid item details.");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name: name,
        category: category,
        type: type,
        price: price,
        description: description,
        owner: currentUser.name,
        ownerId: currentUser.id,
        emoji: getCategoryEmoji(category)
    };

    products.unshift(newProduct);

    saveProducts();

    document.getElementById("postForm").reset();

    closeModals();

    displayProducts();

    showToast("Your item has been successfully posted!");
});

// ==========================================
// CATEGORY EMOJI
// ==========================================

function getCategoryEmoji(category) {
    const emojis = {
        "Books": "📚",
        "School Supplies": "✏️",
        "Bags": "🎒",
        "Others": "📦"
    };

    return emojis[category] || "📦";
}

// ==========================================
// SECURITY: HTML TEXT ESCAPING
// ==========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts() {
    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    const searchInput = document.getElementById("searchInput").value.toLowerCase().trim();
    const categoryFilter = document.getElementById("categoryFilter").value;

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchInput) ||
            product.description.toLowerCase().includes(searchInput) ||
            product.category.toLowerCase().includes(searchInput);

        const matchesCategory =
            categoryFilter === "All" || product.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <p class="empty-message">
                No school supplies found. Try another search.
            </p>
        `;
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">
            <div class="product-emoji">
                ${getCategoryEmoji(product.category)}
            </div>

            <h3>${escapeHTML(product.name)}</h3>

            <p>${escapeHTML(product.description)}</p>

            <p><strong>Category:</strong> ${escapeHTML(product.category)}</p>

            <p><strong>Posted by:</strong> ${escapeHTML(product.owner)}</p>

            <span class="product-type">${escapeHTML(product.type)}</span>

            <span class="product-price">
                ${product.type === "Donate" || product.type === "Exchange"
                    ? "Free / Exchange"
                    : "₱" + Number(product.price).toLocaleString("en-PH")}
            </span>

            <button class="btn-primary full-width"
                style="margin-top:15px"
                onclick="contactSeller(${Number(product.id)})">
                ${product.type === "Exchange" ? "Request Exchange" :
                  product.type === "Donate" ? "Request Donation" :
                  "Contact Seller"}
            </button>
        </article>
    `).join("");
}

// ==========================================
// CONTACT SELLER
// ==========================================

function contactSeller(productId) {
    if (!currentUser) {
        showToast("Please login to contact a student.");
        showLogin();
        return;
    }

    const product = products.find(item => item.id === productId);

    if (!product) {
        showToast("Item not found.");
        return;
    }

    if (product.ownerId === currentUser.id) {
        showToast("This is your own listing.");
        return;
    }

    showToast("Item posted by " + product.owner + ". Contact feature is a demo only.");
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

function initializeCampusSwap() {
    try {
        saveProducts();
        displayProducts();
        updateNavigation();

        console.log("CampusSwap successfully loaded!");
    } catch (error) {
        console.error("CampusSwap initialization error:", error);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeCampusSwap);
} else {
    initializeCampusSwap();
}
