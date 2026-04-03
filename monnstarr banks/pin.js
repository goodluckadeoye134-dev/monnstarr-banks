const pinInput = document.getElementById("pinInput");
const msg = document.getElementById("msg");

/* CHECK IF PIN EXISTS */
let savedPin = localStorage.getItem("pin");

function submitPin(){

let pin = pinInput.value;

/* VALIDATION */
if(pin.length !== 4){
msg.textContent = "PIN must be 4 digits";
return;
}

/* FIRST TIME SETUP */
if(!savedPin){
localStorage.setItem("pin", pin);
msg.textContent = "PIN created! Redirecting...";
setTimeout(()=>{
window.location.href = "dashboard.html";
},1000);
return;
}

/* LOGIN CHECK */
if(pin === savedPin){
msg.textContent = "Welcome to dashboard...";
setTimeout(()=>{
window.location.href = "dashboard.html";
},800);
}else{
msg.textContent = "Wrong PIN. Try again";
pinInput.value = "";
}
}
