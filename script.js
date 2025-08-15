let startDate;
let endDate;
document.getElementById("startButton").addEventListener("click",clickButton)


function clickButton(){
const endInput = document.getElementById("endDate").value;
const startInput = document.getElementById("startDate").value;

if(!startInput || !endInput){
    alert("Enter both the values.");
    return;

}
startDate = new Date(startInput).getTime();
endDate = new Date(endInput).getTime();

startTimer();
}

function startTimer(){
    
let x = setInterval(function updateTimer() {
    const now = new Date().getTime();
    const distanceCovered = now - startDate;
    const distancePending = endDate - now;

    // Calculate days, hours, minutes, seconds
    const days = Math.floor(distancePending / (24 * 60 * 60 * 1000));
    const hours = Math.floor((distancePending % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const mins = Math.floor((distancePending % (60 * 60 * 1000)) / (60 * 1000));
    const seconds = Math.floor((distancePending % (60 * 1000)) / 1000);

    // Populate DOM
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = mins;
    document.getElementById("seconds").innerHTML = seconds;

    // Progress bar
    const totalDistance = endDate - startDate;
    const percentageDistance = (distanceCovered/totalDistance) * 100;
    document.getElementById("progress-bar").style.width = percentageDistance + "%";

    // If time is up
    if (distancePending < 0) {
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "EXPIRED";
        document.getElementById("progress-bar").style.width = "100%";
    }
}, 1000);
}
