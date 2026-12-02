
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apikey:"// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDxTBGDD2v8r2K61KuzHUEL6kYLsDLk7eU",
  authDomain: "smart-canteen-2.firebaseapp.com",
  projectId: "smart-canteen-2",
  storageBucket: "smart-canteen-2.firebasestorage.app",
  messagingSenderId: "802913865978",
  appId: "1:802913865978:web:3e9eb345803c45b8fdf943",
  measurementId: "G-RTCD76GNTS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);",
  authDomain: "smart-canteen-2.firebaseapp.com",
  projectId: "smart-canteen-2",
  storageBucket: "smart-canteen-2.firebasestorage.app",
  messagingSenderId: "802913865978",
  appId: "1:802913865978:web:3e9eb345803c45b8fdf943"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle =
    payload.notification?.title || "SMART CANTEEN";

  const notificationOptions = {
    body: payload.notification?.body || "New order received!",
    icon: "./smart-canteen-icon-192.png",
    data: payload.data || {}
  };

  self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});

const CACHE_NAME = "smart-canteen-v2";

const FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./smart-canteen-icon-192.png",
  "./smart-canteen-icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.method === "GET") {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
  }
});

