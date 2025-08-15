// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAXYeLUjVuPWS5Ry8T3nxB-4KXjx5VHvn4",
  authDomain: "laporan-surat-pontren.firebaseapp.com",
  projectId: "laporan-surat-pontren",
  storageBucket: "laporan-surat-pontren.firebasestorage.app",
  messagingSenderId: "953731940252",
  appId: "1:953731940252:web:415060627ea031177d9259"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Service Worker sederhana untuk cache aset agar bisa offline
const CACHE = "pdpontren-surat-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./app.js",
  "./manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  e.respondWith(
    caches.match(req).then(res => res || fetch(req))
  );
});
