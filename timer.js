let seconds=0;

let timer;


function startTimer(){


clearInterval(timer);


timer=setInterval(()=>{


seconds++;


let min=
Math.floor(seconds/60);


let sec=
seconds%60;



document.getElementById(
"timer"
).innerText=

`${min}:${sec<10?"0":""}${sec}`;


},1000);


}