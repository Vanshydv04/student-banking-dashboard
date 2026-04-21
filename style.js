let balance = 0;

function deposit() {
let amt = parseInt(document.getElementById("amount").value);
if (amt > 0) {
balance += amt;
updateBalance();
}
}

function withdraw() {
let amt = parseInt(document.getElementById("amount").value);
if (amt > 0 && amt <= balance) {
balance -= amt;
updateBalance();
}
}

function updateBalance() {
document.getElementById("balance").innerText = balance;
}

function toggleTheme() {
document.body.classList.toggle("dark");
}
