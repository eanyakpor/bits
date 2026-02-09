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