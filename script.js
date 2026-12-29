
// HADI WALLET

// Load saved balance
let balance = Number(localStorage.getItem("walletBalance")) || 0;

// Generate unique demo card details for each browser
function getOrCreateCardDetails() {
    let lastFour = localStorage.getItem("walletLastFour");
    let cvv = localStorage.getItem("walletCVV");

    if (!lastFour) {
        lastFour = String(Math.floor(1000 + Math.random() * 9000));
        localStorage.setItem("walletLastFour", lastFour);
    }

    if (!cvv) {
        cvv = String(Math.floor(100 + Math.random() * 900));
        localStorage.setItem("walletCVV", cvv);
    }

    return { lastFour, cvv };
}

const card = getOrCreateCardDetails();

// Card details
document.getElementById("lastFour").textContent = card.lastFour;

document.getElementById("fullCardNumber").textContent =
    `5022 **** **** ${card.lastFour}`;

document.getElementById("cvv").textContent = card.cvv;

// Flip card animation
function flipCard() {
    document.getElementById("bankCard").classList.toggle("flipped");
}

// Save balance
function saveBalance() {
    localStorage.setItem("walletBalance", balance);
}

// Format money
function formatMoney(amount) {
    return amount.toLocaleString("en-US");
}

// Display balance
function showBalance() {
    document.getElementById("balance").textContent =
        formatMoney(balance) + " Toman";
}

// Show message
function showMessage(message) {
    document.getElementById("message").textContent = message;
}

// Load transaction history
function getTransactions() {
    try {
        return JSON.parse(
            localStorage.getItem("walletTransactions")
        ) || [];
    } catch {
        return [];
    }
}

// Save transaction
function addTransaction(type, amount) {
    let transactions = getTransactions();

    transactions.unshift({
        type: type,
        amount: amount,
        date: new Date().toLocaleString("en-GB")
    });

    // Keep only 10 latest transactions
    transactions = transactions.slice(0, 10);

    localStorage.setItem(
        "walletTransactions",
        JSON.stringify(transactions)
    );

    showTransactions();
}

// Display transaction history
function showTransactions() {
    const list = document.getElementById("transactionList");
    const transactions = getTransactions();

    list.innerHTML = "";

    if (transactions.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-history";
        empty.textContent = "Hanooz amaliyati sabt nashode ast!";
        list.appendChild(empty);
        return;
    }

    transactions.forEach(transaction => {
        const isDeposit = transaction.type === "deposit";

        const item = document.createElement("div");
        item.className = "transaction-item";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const icon = document.createElement("div");
        icon.className = "transaction-icon " +
            (isDeposit ? "in" : "out");
        icon.textContent = isDeposit ? "+" : "−";

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = isDeposit ? "Variz" : "Bardasht";

        const date = document.createElement("small");
        date.textContent = transaction.date;

        details.appendChild(title);
        details.appendChild(date);

        info.appendChild(icon);
        info.appendChild(details);

        const amount = document.createElement("div");
        amount.className = "transaction-amount " +
            (isDeposit ? "in" : "out");

        amount.textContent =
            (isDeposit ? "+" : "-") +
            formatMoney(transaction.amount) + " T";

        item.appendChild(info);
        item.appendChild(amount);

        list.appendChild(item);
    });
}

// Deposit
function deposit() {
    const input = document.getElementById("amount");
    const amount = Number(input.value);

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        showMessage("Lotfan mablaghe sahih vared konid!");
        return;
    }

    if (!Number.isSafeInteger(balance + amount)) {
        showMessage("Mablagh bis az had mojaz ast!");
        return;
    }

    balance += amount;

    saveBalance();
    showBalance();
    addTransaction("deposit", amount);

    showMessage("Variz ba movafaghiyat anjam shod!");

    input.value = "";
}

// Withdraw
function withdraw() {
    const input = document.getElementById("amount");
    const amount = Number(input.value);

    if (!Number.isSafeInteger(amount) || amount <= 0) {
        showMessage("Lotfan mablaghe sahih vared konid!");
        return;
    }

    if (amount > balance) {
        showMessage("Mojoodi kafi nist!");
        return;
    }

    balance -= amount;

    saveBalance();
    showBalance();
    addTransaction("withdraw", amount);

    showMessage("Bardasht ba movafaghiyat anjam shod!");

    input.value = "";
}

// Initial setup
showBalance();
showTransactions();
