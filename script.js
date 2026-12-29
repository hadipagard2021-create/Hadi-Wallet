```javascript
let balance = Number(localStorage.getItem("walletBalance")) || 0;

function showBalance() {
    document.getElementById("balance").innerText =
        balance.toLocaleString("en-US") + " Toman";
}

function deposit() {
    let amount = Number(document.getElementById("amount").value);

    if (amount <= 0 || !Number.isFinite(amount)) {
        showMessage("Please enter a valid amount!");
        return;
    }

    balance += amount;

    localStorage.setItem("walletBalance", balance);

    showBalance();

    showMessage("Deposit successful!");
    
    document.getElementById("amount").value = "";
}

function withdraw() {
    let amount = Number(document.getElementById("amount").value);

    if (amount <= 0 || !Number.isFinite(amount)) {
        showMessage("Please enter a valid amount!");
        return;
    }

    if (amount > balance) {
        showMessage("Insufficient balance!");
        return;
    }

    balance -= amount;

    localStorage.setItem("walletBalance", balance);

    showBalance();

    showMessage("Withdrawal successful!");

    document.getElementById("amount").value = "";
}

function showMessage(message) {
    document.getElementById("message").innerText = message;
}

showBalance();
```
