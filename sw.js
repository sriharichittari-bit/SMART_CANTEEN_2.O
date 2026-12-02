
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "BLX6gtIToFR4NjlVZ5_lbeAub1bvqp2FwrdH_kyS9IFK0MCwlo-qmYiJeyHY2OjNll6hCAeHdtW_24XYmYEgGEE",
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

