<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SMART CANTEEN 2.0</title>
    <link rel="stylesheet" href="style.css">
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f3f5fa;
            margin: 0;
            padding: 18px;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background: white;
            padding: 20px;
            border-radius: 14px;
            box-shadow: 0 3px 15px #0002;
        }
        h1, h2 { color: #173b70; }
        input, select {
            display: block;
            width: 100%;
            box-sizing: border-box;
            padding: 12px;
            margin: 10px 0;
            border: 1px solid #ccc;
            border-radius: 7px;
        }
        button {
            background: #174b91;
            color: white;
            padding: 11px 15px;
            border: 0;
            border-radius: 7px;
            margin: 5px 3px;
            cursor: pointer;
        }
        .secondary { background: #555; }
        .item {
            border: 1px solid #ddd;
            padding: 12px;
            margin: 10px 0;
            border-radius: 9px;
        }
        .hidden { display: none; }
        .note { color: #8a4b00; font-size: 14px; }
    </style>
    <link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#1565c0">
</head>
  <>
<>


<div class="container" id="homePage">

    <h1>🌿 SMART CANTEEN 2.0</h1>

    <p style="text-align:center; color:#64796b; margin-bottom:25px;">
        Smart College Canteen Management System
    </p>

    <div style="text-align:center; margin:25px 0;">
        <div style="font-size:65px;">🍽️</div>
        <h2>Welcome!</h2>
        <p>Fresh Food • Fast Service • Smart Ordering</p>
    </div>

    <button onclick="showPage('studentLogin')">
        🎓 Student Login
    </button>

    <button class="secondary" onclick="showPage('managerLogin')">
        👨‍💼 Manager Login
    </button>

    <p class="note">A smarter way to order your food.</p>
</div>

<div class="container hidden" id="studentLogin">

    <h2>Student Login</h2>

    <select id="collegeName">
        <option value="">Select Your College</option>
        <option value="PEC">Prakasam Engineering College</option>
        <option value="PDC">Prakasam Degree College</option>
        <option valur="ADHU">Andhra University</option>
        <option valie="JNTU">JNTU Kakinada</option>
        <option value="ANU">Acharya Nagarjuna University</option>
        <option value="GLIM">A1 Global Institute of Engineering & Technology</option>
        <option value="ABRK">ABR College of Engineering & Technology</option>
        <option value="BVSR">Buchepalli Venkayamma Subbareddy Engineering College</option>
        <option value="CECC">Chirala Engineering College</option>
        <option value="SGIT">Dr. Samuel George Institute of Engineering & Technology</option>
        <option value="IITM">Indira Institute of Technology & Science</option>
        <option value="KCIT">Krishna Chaitanya Institute of Technology & Sciences</option>
        <option value="MLEC">Malineni Lakshmaiah Engineering College</option>
        <option value="PACE">PACE Institute of Technology & Sciences</option>
        <option value="PKSK">Prakasam Engineering College</option>
        <option value="QISE">QIS College of Engineering & Technology</option>
        <option value="QIES2">QIS College of Engineering & Technology 2nd Shift</option>
        <option value="RNEC">Rao & Naidu Engineering College</option>
        <option value="RGAN">RISE Gandhi Group of Institutions</option>
        <option value="RPRA">RISE Prakasam Group of Institutions</option>
        <option value="SSNE">Sri Satya Narayana Engineering College</option>
        <option value="SSNO">Sri Veeravenkata Satyanarayana Engineering College</option>
     </select>


    <input id="studentNumber" placeholder="Admission Number / Roll Number">

    <button onclick="studentContinue()">Continue</button>

</div>

<div class="container hidden" id="studentVerification">

    <h2>Student Verification</h2>

    <p>Demo OTP: 123456</p>

    <p class="note">Demo only. No real SMS is sent.</p>

    <input id="studentOTP" placeholder="Enter 6-digit OTP" maxlength="6">

    <button onclick="verifyStudent()">Verify OTP</button>

</div>

<div class="container hidden" id="studentMenu">
<div class="menu-container" style="text-align:right;">
    <button onclick="toggleStudentMenu()">⋮</button>

    <div id="studentOptions" class="hidden">
        <button onclick="studentLogout()">Logout</button>
    </div>
</div>
    <h1>🍽️ SMART CANTEEN 2.0</h1>

    <p style="text-align:center; color:#64796b;">
        Welcome! Choose your favourite food.
    </p>

    <h3>🌿 Today's Food Menu</h3>

    <div id="studentFoodList"></div>

    <div style="background:#e5f2e9; padding:15px; border-radius:12px; margin-top:18px;">
        <h3 id="cartCount">Cart: 0 items</h3>
        <button onclick="viewCart()">🛒 View My Cart</button>
    </div>
</div>
<div class="container hidden" id="cartPage">

    <h1>🛒 My Cart</h1>

    <p style="text-align:center; color:#64796b;">
        Review your food order
    </p>

    <div id="cartItems"></div>

    <div style="background:#e5f2e9; padding:15px; border-radius:12px; margin:18px 0;">
        <h3 id="cartTotal">Total: ₹0</h3>
    </div>

    <h3>💳 Scan & Pay</h3>

    <p class="note">
        Scan the canteen QR code to make payment.
    </p>

    <div id="studentPaymentQR">
        <p>Payment QR Code will appear here.</p>
    </div>

    <p class="note">
        Payment gateway is not connected yet.
        Demo order confirmation only.
    </p>

    <button onclick="demoPayment()">
        Confirm Demo Order
    </button>

    <button class="secondary" onclick="showPage('studentMenu')">
        Back to Menu
    </button>

</div>


<div class="container hidden" id="managerLogin">

    <h2>Manager Login</h2>

    <input id="collegeCode" placeholder="College Code">
    <input id="managerEmail" type="email" placeholder="Manager Email">
    <input id="managerPassword" type="password" placeholder="College Password">

    <p class="note">Demo login: PEC001 / PEC123</p>

    <button onclick="managerContinue()">Login</button>

    <button class="secondary" onclick="goHome()">Back</button>

</div>

<div class="container hidden" id="orderConfirmation">

    <h2>Order Confirmation</h2>

    <p id="confirmedOrderId"></p>
    <p id="confirmedOrderTotal"></p>
    <p id="confirmedPaymentStatus"></p>
    <p id="confirmedToken"></p>

    <button onclick="showPage('studentMenu')">
        Back to Menu
    </button>

</div>


<div class="container hidden" id="managerDashboard">
<div style="text-align:right;">
    <button onclick="toggleManagerMenu()">⋮</button>

    <div id="managerOptions" class="hidden">
        <button onclick="managerLogout()">Logout</button>
    </div>
</div>
    <h1>👨‍💼 Manager Dashboard</h1>
  <button onclick="enableManagerNotifications().then(token => {
    if (token) {
        alert('Manager Notifications Enabled!');
    } else {
        alert('Notification permission not granted or error occurred.');
    }
})">
    🔔 Enable Manager Notifications
  </button>
  <button onclick="testTokenGeneration()">
    🧪 Test Token Generation
  </button>

    <p style="text-align:center; color:#64796b;">
        SMART CANTEEN 2.0 Management Panel
    </p>

    <h3>➕ Add Food Item</h3>

    <input id="foodName" placeholder="Enter Food Name">

    <input id="foodPrice" type="number"
        placeholder="Enter Food Price">

    <button onclick="addFood()">Add Food Item</button>

    <h3>🍽️ Available Food Items</h3>

    <div id="managerFoodList"></div>

    <h3>💳 Canteen Payment QR Code</h3>

    <p class="note">Upload the canteen payment QR image.</p>

    <input type="file" id="paymentQR" accept="image/*">

    <button onclick="savePaymentQR()">
        Save Payment QR
    </button>

    <div id="qrPreview"></div>

    <h3>📋 Student Orders</h3>

    <div id="managerOrderList">
        No Orders Yet
    </div>

</div>
    
<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getMessaging,
  getToken,
  onMessage
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  runTransection
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
const firebaseConfig = {
  apiKey: "AIzaSyDxTBGDD2v8r2K61KuzHUEL6kYLsDLk7eU",
  authDomain: "smart-canteen-2.firebaseapp.com",
  projectId: "smart-canteen-2",
  storageBucket: "smart-canteen-2.firebasestorage.app",
  messagingSenderId: "802913865978",
  appId: "1:802913865978:web:3e9eb345803c45b8fdf943",
  measurementId: "G-RTCD76GNTS"
};
const app = initializeApp(firebaseConfig);
window.db = getFirestore(app);
  const auth = getAuth(app);

window.firebaseAuth = {
    auth,
    signInWithEmailAndPassword,
    signOut
};
let messaging = null;

try {
    messaging = getMessaging(app);
} catch (error) {
    console.warn("Firebase Messaging unavailable:", error);
}
window.firebaseMessaging = {
  messaging,
  getToken,
  onMessage
};
  window.enableManagerNotifications = async function () {
  try {
    const registration = await window.swRegistrationPromise;
if (!messaging) {
    throw new Error("Firebase Messaging is unavailable in this browser.");
}
    if (!registration) {
      throw new Error("Service Worker not ready");
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      return false;
    }

    const token = await getToken(messaging, {
      vapidKey: "BLX6gtIToFR4NjlVZ5_lbeAub1bvqp2FwrdH_kyS9IFK0MCwlo-qmYiJeyHY2OjNll6hCAeHdtW_24XYmYEgGEE",
      serviceWorkerRegistration: registration
    });

    return token;

  } catch (error) {
    console.error("Notification Error:", error);
    return false;
  }
};
window.db = getFirestore(app);

window.firebaseDB = {
  db: window.db,
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  runTransaction
};

const appScript = document.createElement("script");
appScript.src = "script.js";
document.body.appendChild(appScript);
</script>

<script>
window.swRegistrationPromise = null;

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    window.swRegistrationPromise = navigator.serviceWorker.register("./sw.js")
      .then(registration => {
        console.log("SMART CANTEEN App Ready");
        return registration;
      })
      .catch(error => {
        console.log("Service Worker Error:", error);
        throw error;
      });
  });
}
</script>

</body>
</html>

