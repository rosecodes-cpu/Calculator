const display= document.getElementById("display");
const body=document.body;
function appendValue(value)
{
    display.value+=value;

}

function clearDisplay()
{
     display.value="";

}
function backspace()
{
    display.value=display.value.slice(0,-1);
}

function calculate(){
    try{
        display.value= eval(display.value);
        // display.value=Function("return"+display.value)();

    }
    catch{
        display.value= "Error";
    }
}

function toggleTheme(){
    body.classList.toggle("light");
    body.classList.toggle("dark");
    const btn =document.querySelector(".theme-btn");
    btn.textContent=body.classList.contains("dark")?"🌙":"☀️";

}

document.addEventListener("keydown",(e)=>{
if ("0123456789+-*/.".includes(e.key))
{
    appendValue(e.key);
}
if(e.key=="Enter")
{
    calculate()
}
if(e.key=="Backspace")
{
    backspace();
}
if(e.key=="Escape")
{
    clearDisplay();
}
});