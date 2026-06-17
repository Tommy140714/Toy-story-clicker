// Game variables
let sparks = 0;

// Toy Counts
let toyCounts = { woody: 0, army: 0, slinky: 0, rex: 0, bullseye: 0 };

// Toy Costs
let toyCosts = { woody: 15, army: 100, slinky: 500, rex: 3000, bullseye: 15000 };

// Rates (Sparks per second per item)
const toyRates = { woody: 1, army: 5, slinky: 25, rex: 100, bullseye: 500 };

// Get HTML elements
const scoreDisplay = document.getElementById("score");
const clickBtn = document.getElementById("click-btn");

const buttons = {
    woody: document.getElementById("buy-woody"),
    army: document.getElementById("buy-army"),
    slinky: document.getElementById("buy-slinky"),
    rex: document.getElementById("buy-rex"),
    bullseye: document.getElementById("buy-bullseye")
};

const costDisplays = {
    woody: document.getElementById("woody-cost"),
    army: document.getElementById("army-cost"),
    slinky: document.getElementById("slinky-cost"),
    rex: document.getElementById("rex-cost"),
    bullseye: document.getElementById("bullseye-cost")
};

// Manual Click Logic
clickBtn.addEventListener("click", () => {
    sparks++;
    updateDisplay();
});

// Helper function to set up buying logic for each toy
function setupShopItem(toyKey) {
    buttons[toyKey].addEventListener("click", () => {
        if (sparks >= toyCosts[toyKey]) {
            sparks -= toyCosts[toyKey];
            toyCounts[toyKey]++;
            toyCosts[toyKey] = Math.floor(toyCosts[toyKey] * 1.5); // Increase price
            updateDisplay();
        } else {
            alert("You need more imagination to bring them to life!");
        }
    });
}

// Initialize shop item event listeners
setupShopItem("woody");
setupShopItem("army");
setupShopItem("slinky");
setupShopItem("rex");
setupShopItem("bullseye");

// Game Loop (Runs every 1 second)
setInterval(() => {
    let totalIncome = 0;
    totalIncome += toyCounts.woody * toyRates.woody;
    totalIncome += toyCounts.army * toyRates.army;
    totalIncome += toyCounts.slinky * toyRates.slinky;
    totalIncome += toyCounts.rex * toyRates.rex;
    totalIncome += toyCounts.bullseye * toyRates.bullseye;
    
    sparks += totalIncome;
    updateDisplay();
}, 1000);

// Update display text
function updateDisplay() {
    scoreDisplay.innerText = sparks;
    for (let key in toyCosts) {
        costDisplays[key].innerText = toyCosts[key];
    }
}