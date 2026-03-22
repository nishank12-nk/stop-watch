
let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;
let records = [];

function updateDisplay(){
let h = hours < 10 ? "0"+hours : hours;
let m = minutes < 10 ? "0"+minutes : minutes;
let s = seconds < 10 ? "0"+seconds : seconds;

document.getElementById("display").innerText = h+":"+m+":"+s;
}

function stopwatch(){
seconds++;

if(seconds==60){
seconds=0;
minutes++;
}

if(minutes==60){
minutes=0;
hours++;
}

updateDisplay();
}

function start(){
if(timer!==null) return;
timer=setInterval(stopwatch,1000);
}

function stop(){
clearInterval(timer);
timer=null;
}

function reset(){
stop();
seconds=0;
minutes=0;
hours=0;
updateDisplay();

records=[];
document.getElementById("records").innerHTML="";
}

function record(){

let current=document.getElementById("display").innerText;

if(records.length==3){
records.shift();
}

records.push(current);

let list=document.getElementById("records");
list.innerHTML="";

for(let i=0;i<records.length;i++){
list.innerHTML+="<li>"+records[i]+"</li>";
}

}