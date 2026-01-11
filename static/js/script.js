const start = document.getElementById('startButton');
const stop = document.getElementById('stopButton');
const reset = document.getElementById('reset');
const timerDisplay = document.getElementById('timer');    

let time = 1500;
let interval;

const UpdateDisplay = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    timerDisplay.innerHTML = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

const StartTimer = () => {
    interval = setInterval(() => {
        time--;
        UpdateDisplay();

        if (time <= 0) {
            clearInterval(interval);
            alert("Time's up!");
            time = 1500;
            UpdateDisplay();
        }
    }, 1000)
}

const StopTimer = () => {
    clearInterval(interval);
}

const ResetTimer = () => {
    clearInterval(interval);
    time = 1500;
    UpdateDisplay();
}

start.addEventListener('click', StartTimer);
stop.addEventListener('click', StopTimer);
reset.addEventListener('click', ResetTimer);