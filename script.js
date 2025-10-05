const title = document.getElementById('title');
const btn = document.getElementById('btn+');
const rst = document.getElementById('rst');
const btn2 = document.getElementById('btn-');

let seconds = 0;
let speed = 1000;
let timer = null;

function formatTime(sec) {
    let min = Math.floor(sec / 60);
    let s = sec % 60;
    if (min < 10) min = "0" + min;
    if (s < 10) s = "0" + s;
    return min + ":" + s;

}

function startTimer(){
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
        seconds++;
        title.textContent = formatTime(seconds);

    }, speed);
}



btn.addEventListener('click', () => {
    document.body.style.backgroundColor = "lightgreen";
    title.style.color = "lightcoral";
    if (speed > 200){
        speed -=200;
    }
    startTimer();
});

btn2.addEventListener('click', () => {
    document.body.style.backgroundColor = "lightcoral";
    title.style.color = "lightgreen";
    speed += 200;
    startTimer();
});

rst.addEventListener('click', () =>{
    document.body.style.backgroundColor = "grey";
    title.style.color = "black";
    seconds  = 0;
    speed = 1000;
    startTimer();
});

startTimer(); 