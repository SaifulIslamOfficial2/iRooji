import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// ── Google Translate crash protection ──
// Chrome-এর "Translate to English" feature DOM-এর text node গুলোকে <font> tag-এ
// মুড়ে দেয়। এরপর user অন্য page-এ গেলে React পুরনো node remove করতে গিয়ে
// "Failed to execute 'removeChild' on 'Node'" error-এ crash করে —
// icon ভেঙে যাওয়া আর page navigate করলেই error আসার মূল কারণ এটাই।
// নিচের patch টা সেই crash আটকায় (React team-এর জানা workaround)।
if (typeof Node === 'function' && Node.prototype) {
  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) {
      return child; // Translate-এর সরানো node — চুপচাপ ignore
    }
    return originalRemoveChild.apply(this, arguments);
  };
  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) {
      return originalInsertBefore.call(this, newNode, null); // শেষে বসাও, crash নয়
    }
    return originalInsertBefore.apply(this, arguments);
  };
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// ── Service Worker ──
// Production: register (push notification + offline shell-এর জন্য)
// Development: আগের কোনো SW থাকলে unregister + cache মুছে দাও —
// নাহলে পুরনো cached file-এর কারণে page navigate করলে white screen আসে
if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  } else {
    navigator.serviceWorker.getRegistrations()
      .then(regs => regs.forEach(r => r.unregister()))
      .catch(() => {});
    if (window.caches?.keys) {
      caches.keys().then(keys => keys.forEach(k => caches.delete(k))).catch(() => {});
    }
  }
}
