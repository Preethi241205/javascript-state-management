let count = 0; // State

function increment() {
    count++;
    document.getElementById("count").textContent = count;
}

function decrement() {
    count--;
    document.getElementById("count").textContent = count;
}