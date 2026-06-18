let runs = 0;
let wickets = 0;
let balls = 0;

let history = [];

function saveState() {
    history.push({
        runs: runs,
        wickets: wickets,
        balls: balls
    });
}

function updateDisplay() {

    document.getElementById("score").innerText =
        runs + "/" + wickets;

    let overs =
        Math.floor(balls / 6) + "." + (balls % 6);

    document.getElementById("overs").innerText =
        overs;

    let runRate = balls > 0
        ? (runs / (balls / 6)).toFixed(2)
        : "0.00";

    document.getElementById("runrate").innerText =
        runRate;
}

function addRuns(run) {

    saveState();

    runs += run;
    balls++;

    updateDisplay();
}

function wicket() {

    saveState();

    wickets++;
    balls++;

    updateDisplay();
}

function wide() {

    saveState();

    runs++;

    updateDisplay();
}

function undo() {

    if (history.length === 0) return;

    let previous = history.pop();

    runs = previous.runs;
    wickets = previous.wickets;
    balls = previous.balls;

    updateDisplay();
}

updateDisplay();