let foodItems = JSON.parse(localStorage.getItem("foodItems")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let cart = [];

const firebaseDB = window.firebaseDB;
const db = firebaseDB ? firebaseDB.db : null;

let currentStudent = "";

function saveData() {
    localStorage.setItem("foodItems", JSON.stringify(foodItems));
    localStorage.setItem("orders", JSON.stringify(orders));
}

function showPage(pageId) {  
    document.querySelectorAll(".container").forEach(page => {
        page.classList.add("hidden");
    });
    document.getElementById(pageId).classList.remove("hidden");
}

function goHome() {
    cart = [];
    showPage("homePage");
}

function studentContinue() {
    const college = document.getElementById("collegeName").value;
    const number = document.getElementById("studentNumber").value.trim();

    if (!college || !number) {
        alert("Select college and enter your student number.");
        return;
    }

    currentStudent = number;
    showPage("studentVerification");
}

function verifyStudent() {
    const otp = document.getElementById("studentOTP").value;

    if (otp !== "123456") {
        alert("Invalid demo OTP.");
        return;
    }

    alert("Demo verification successful!");

localStorage.setItem("smartCanteenSession", JSON.stringify({
    role: "student",
    student: currentStudent,
    college: document.getElementById("collegeName").value
}));

showStudentFood();
showPage("studentMenu");
}

async function managerContinue() {
    const code = document.getElementById("collegeCode").value.trim();
    const email = document.getElementById("managerEmail").value.trim();
    const password = document.getElementById("managerPassword").value;

    if (!code || !email || !password) {
        alert("Please enter College Code, Email and Password.");
        return;
    }

    if (code !== "PEC001") {
        alert("Invalid College Code.");
        return;
    }

    try {
        await window.firebaseAuth.signInWithEmailAndPassword(
            window.firebaseAuth.auth,
            email,
            password
        );
      localStorage.setItem("smartCanteenSession", JSON.stringify({
    role: "manager"
}));

        showManagerFood();
        showManagerOrders();
        showPage("managerDashboard");

        alert("Manager Login Successful!");

    } catch (error) {
        console.error("Manager Login Error:", error);
        alert("Login failed. Please check your Email and Password.");
    }
}

function showManagerFood() {
    const list = document.getElementById("managerFoodList");
    list.innerHTML = "";

    if (foodItems.length === 0) {
        list.textContent = "No Food Items Added";
        return;
    }

    foodItems.forEach((food, index) => {
        const item = document.createElement("div");
        item.className = "item";

        const details = document.createElement("p");
        details.textContent = food.name + " - ₹" + food.price +
            " - " + (food.available ? "Available" : "Not Available");

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.onclick = () => editFood(index);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.onclick = () => deleteFood(index);

        const status = document.createElement("button");
        status.textContent = "Change Availability";
        status.onclick = () => toggleFoodAvailability(index);

        item.append(details, edit, remove, status);
        list.appendChild(item);
    });
}

function editFood(index) {
    const newName = prompt("Enter new food name:", foodItems[index].name);
    if (newName === null || !newName.trim()) return;

    const newPrice = prompt("Enter new price:", foodItems[index].price);
    if (newPrice === null || Number(newPrice) <= 0) return;

    foodItems[index].name = newName.trim();
    foodItems[index].price = Number(newPrice);

    saveData();
    showManagerFood();
}

function deleteFood(index) {
    if (!confirm("Delete this food item?")) return;

    foodItems.splice(index, 1);
    saveData();
    showManagerFood();
}

function toggleFoodAvailability(index) {
    foodItems[index].available = !foodItems[index].available;
    saveData();
    showManagerFood();
}

function showStudentFood() {
    const list = document.getElementById("studentFoodList");
    list.innerHTML = "";

    const availableFoods = foodItems
        .map((food, index) => ({ food, index }))
        .filter(item => item.food.available);

    if (availableFoods.length === 0) {
        list.textContent = "No Food Items Available";
        return;
    }

    availableFoods.forEach(({ food, index }) => {
        const item = document.createElement("div");
        item.className = "item";

        const name = document.createElement("h3");
        name.textContent = food.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + food.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.onclick = () => addToCart(index);

        item.append(name, price, button);
        list.appendChild(item);
    });
}

function addToCart(index) {
    const food = foodItems[index];

    if (!food || !food.available) {
        alert("This food is not available.");
        return;
    }

    cart.push({
        name: food.name,
        price: food.price
    });

    document.getElementById("cartCount").textContent =
        "Cart: " + cart.length + " items";

    alert(food.name + " added to cart!");
}

function viewCart() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const list = document.getElementById("cartItems");
    list.innerHTML = "";

    let total = 0;

    cart.forEach(food => {
        const item = document.createElement("p");
        item.textContent = food.name + " - ₹" + food.price;
        list.appendChild(item);
        total += food.price;
    });

    document.getElementById("cartTotal").textContent =
        "Total: ₹" + total;

const savedQR = localStorage.getItem("canteenPaymentQR");
const qrArea = document.getElementById("studentPaymentQR");

qrArea.innerHTML = "";

if (savedQR) {
    const qrImage = document.createElement("img");
    qrImage.src = savedQR;
    qrImage.style.width = "220px";
    qrImage.style.maxWidth = "100%";
    qrArea.appendChild(qrImage);
} else {
    qrArea.textContent = "Manager has not uploaded a QR Code yet.";
}

    showPage("cartPage");
}


let tokenCounter = Number(localStorage.getItem("tokenCounter")) || 1;
let tokenSeries = localStorage.getItem("tokenSeries") || "A1";

async function generateToken() {
    if (!firebaseDB || !firebaseDB.db) {
        throw new Error("Firebase Database not connected");
    }

    const counterRef = firebaseDB.doc(
        firebaseDB.db,
        "tokenCounters",
        "global"
    );

    const result = await firebaseDB.runTransaction(
        firebaseDB.db,
        async (transaction) => {

            const snapshot = await transaction.get(counterRef);

            if (!snapshot.exists()) {
                throw new Error("Token Counter not found");
            }

            let letter = snapshot.data().currentLetter;
            let number = snapshot.data().currentNumber;

            if (number > 100000) {
                if (letter === "Z") {
                    throw new Error("Token limit reached");
                }

                letter = String.fromCharCode(
                    letter.charCodeAt(0) + 1
                );
                number = 1;
            }

            const yearCode = String(new Date().getFullYear()).slice(-2);

            const token = "SC" + yearCode + "F9" + letter + number;

            transaction.update(counterRef, {
                currentLetter: letter,
                currentNumber: number + 1
            });

            return token;
        }
    );

    return result;
}
function demoPayment() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce((sum, food) => sum + food.price, 0);

    const order = {
        id: "SC" + Date.now(),
        student: currentStudent,
        items: cart.map(food => ({
            name: food.name,
            price: food.price
        })),
        total: total,
        status: "DEMO - Not Paid",
        token: "PENDING PAYMENT"
    };

    orders.push(order);
    saveData();

    document.getElementById("confirmedOrderId").textContent =
        "Order ID: " + order.id;

    document.getElementById("confirmedOrderTotal").textContent =
        "Total: ₹" + order.total;

    document.getElementById("confirmedPaymentStatus").textContent =
        "Payment: " + order.status;

    document.getElementById("confirmedToken").textContent =
        "Token: " + order.token;

    cart = [];

    document.getElementById("cartCount").textContent =
        "Cart: 0 items";

    showManagerOrders();
    showPage("orderConfirmation");
}


function showManagerOrders() {
    const list = document.getElementById("managerOrderList");
    list.innerHTML = "";

    if (orders.length === 0) {
        list.textContent = "No Orders Yet";
        return;
    }

    orders.forEach(order => {
        const item = document.createElement("div");
        item.className = "item";

        const heading = document.createElement("h3");
        heading.textContent = "Order ID: " + order.id;

        const details = document.createElement("p");
        const foodDetails = order.items.map(food =>
            food.name + " - ₹" + food.price
        ).join(", ");

        details.textContent =
            "Student: " + order.student +
            " | Food: " + foodDetails +
            " | Total: ₹" + order.total +
            " | Status: " + order.status;

        item.append(heading, details);
        list.appendChild(item);
    });
}

function savePaymentQR() {
    const fileInput = document.getElementById("paymentQR");
    const preview = document.getElementById("qrPreview");

    if (!fileInput.files || fileInput.files.length === 0) {
        alert("Please select a QR Code image.");
        return;
    }

    const file = fileInput.files[0];

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {
        localStorage.setItem("canteenPaymentQR", reader.result);

        preview.innerHTML = "";

        const image = document.createElement("img");
        image.src = reader.result;
        image.style.width = "200px";
        image.style.maxWidth = "100%";

        preview.appendChild(image);

        alert("Payment QR Code saved successfully!");
    };

    reader.readAsDataURL(file);
}

// STUDENT MENU
function toggleStudentMenu() {
    document.getElementById("studentOptions")
        .classList.toggle("hidden");
}

// MANAGER MENU
function toggleManagerMenu() {
    document.getElementById("managerOptions")
        .classList.toggle("hidden");
}

// STUDENT LOGOUT
function studentLogout() {
    localStorage.removeItem("smartCanteenSession");
    currentStudent = "";
    cart = [];
    goHome();
}

// MANAGER LOGOUT

async function managerLogout() {
    try {
        await window.firebaseAuth.signOut(
            window.firebaseAuth.auth
        );

        localStorage.removeItem("smartCanteenSession");
        goHome();

        alert("Manager Logged Out Successfully!");

    } catch (error) {
        console.error("Logout Error:", error);
        alert("Logout failed. Please try again.");
    }
}
// RESTORE LOGIN SESSION


function restoreSession() {
    const savedSession = localStorage.getItem("smartCanteenSession");

    if (!savedSession) {
        showPage("homePage");
        return;
    }

    try {
        const session = JSON.parse(savedSession);

        if (session.role === "student") {
            currentStudent = session.student || "";
            showStudentFood();
            showPage("studentMenu");

        } else if (session.role === "manager") {
            const auth = window.firebaseAuth?.auth;
            const authListener = window.firebaseAuth?.onAuthStateChanged;

            if (!auth || !authListener) {
                showPage("homePage");
                return;
            }

            authListener(auth, (user) => {
                if (user) {
                    showManagerFood();
                    showManagerOrders();
                    showPage("managerDashboard");
                } else {
                    localStorage.removeItem("smartCanteenSession");
                    showPage("homePage");
                }
            });

        } else {
            localStorage.removeItem("smartCanteenSession");
            showPage("homePage");
        }

    } catch (error) {
        console.error("Session Restore Error:", error);
        localStorage.removeItem("smartCanteenSession");
        showPage("homePage");
    }
}

restoreSession();
async function testTokenGeneration() {
    try {
        const token = await generateToken();
        alert("Generated Token: " + token);
    } catch (error) {
        console.error(error);
        alert("Token Error: " + error.message);
    }
}
window.showPage = showPage;
