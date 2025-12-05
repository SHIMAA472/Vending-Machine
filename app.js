let selectedItem = null;
let selectedPrice = 0;
let stateLog = []; // لتخزين كل الـ STATES

function updateScreen(stateMessage) {
    stateLog.push(stateMessage); // أضف الحالة للوج
    document.getElementById("screen").innerText = stateLog.join("\n"); // اعرض كل الحالات
}

function selectItem(name, price) {
    selectedItem = name;
    selectedPrice = price;
    updateScreen(`STATE: SELECTED | ${name} | Price: ₪${price.toFixed(2)}`);
}

function pay() {
    let card = document.getElementById("cardNum").value;
    let cvv = document.getElementById("cvv").value;

    if (!selectedItem) {
        updateScreen("STATE: IDLE | Select an item first!");
        return;
    }

    if (card.length < 6 || cvv.length < 3) {
        updateScreen("STATE: ERROR | Invalid card or CVV!");
        return;
    }

    updateScreen("STATE: PAYING | Payment Successful!");
    let box = document.getElementById("dispense");
    box.style.display = "block";
    box.innerText = `STATE: DISPENSING | Here is your ${selectedItem}! 🟢`;
    updateScreen(`STATE: DISPENSING | ${selectedItem} delivered`);
}

function resetMachine() {
    selectedItem = null;
    selectedPrice = 0;
    stateLog = []; // مسح كل سجل الـ STATES
    document.getElementById("screen").innerText = "STATE: IDLE";
    document.getElementById("cardNum").value = "";
    document.getElementById("cvv").value = "";
    document.getElementById("dispense").style.display = "none";
}



