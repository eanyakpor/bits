"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/main.ts
  var require_main = __commonJS({
    "src/main.ts"() {
      async function main() {
        const el = document.getElementById("app");
        if (!el) {
          return;
        }
        const res = await fetch("http://127.0.0.1:5000/health");
        const data = await res.json();
        el.innerHTML = `
    <h1> bits</h1>
    <p>Backend: ${data.status}`;
      }
      main();
    }
  });
  require_main();
})();
