//calculator
let calcDisplay=document.getElementById('calculatorDisplay');
let calcButtons=document.getElementsByClassName(`calculatorBtn`);
let muteButton=document.getElementById(`muteButton`);
let helpButton=document.querySelector(`.helpButton`);
let helpTab=document.querySelector(`.helpTab`);
let helpButtonTooltip=document.querySelector(`.headerLeft`);



let calcButtonsValue=[];
let clickSound = new Audio(`./audio/keyboard-click-327728.mp3`);
clickSound.volume=0.3;

function playSound(){
  clickSound.pause();
  clickSound.currentTime=0;
  clickSound.play();

}


// helpButton.addEventListener('mouseenter', (e)=>{
//   helpButtonTooltip.style.visibility = "visible";
//   console.log(helpButtonTooltip.style);
//   });
// helpButton.addEventListener('mouseleave', ()=>{
//   helpButtonTooltip.style.visibility = "hidden";
//   console.log("out");
// });


function openHelp(){
  console.log("y")
  if(helpButton.classList.contains(`helpOpen`)){
    helpButton.classList.remove(`helpOpen`);
    helpButtonTooltip.classList.remove(`noHover`);
    helpTab.classList.remove(`helpTabOpen`);
  }
  else{
    helpButton.classList.add(`helpOpen`);
    helpButtonTooltip.classList.add(`noHover`);
    helpTab.classList.add(`helpTabOpen`);
  }
}

function muteSound(){
  if(clickSound.muted){
    clickSound.muted=false;
    muteButton.classList.remove(`muted`);
    muteButton.style.fill="lightgreen";
  }
  else{
    clickSound.muted=true;
    muteButton.classList.add(`muted`);
    muteButton.style.fill="lightsalmon";
  } 
}


for (i=0; i<calcButtons.length; i++)
{
  calcButtonsValue[i]=calcButtons[i].innerHTML;
}

let maxNumLength=13;
let previousBtnClick=undefined;
let operandOne=undefined;
let operandTwo=undefined;
let currentInput=`0`;
let operator="";
let gotNum=false;
let zeroManual=false;

function clickNumber(num){
  
  playSound();

  if(currentInput.length>=maxNumLength){
    currentInput=currentInput;
  }
  else if (previousBtnClick=="=")
  {
    currentInput=num;
    calcDisplay.innerHTML=currentInput;
    operandOne=undefined;
  }
  else if(currentInput==`0`){
    currentInput=num;
    calcDisplay.innerHTML=currentInput;
  }
  else if(currentInput[currentInput.length-1]==0 && currentInput[currentInput.length-2]=="." && zeroManual==false){
    let str=currentInput.toString();
    currentInput=str.substring(0, str.length-1);
    currentInput+=num;
    calcDisplay.innerHTML=currentInput;
    zeroManual=true;
  }
  else{
    currentInput+=num;
    calcDisplay.innerHTML=currentInput;
  }

  gotNum=true;
  previousBtnClick=num;
}

function clickOperator(oprStr){

  playSound();

  if(operandOne==undefined){
    operandOne=Number(calcDisplay.innerHTML);
    currentInput=`0`;
    gotNum=false;
  }
  else if(previousBtnClick==`=`){
    currentInput=`0`;
    gotNum=false;
    operandTwo=undefined;
  }
  else if(operator!=previousBtnClick){
    operandTwo=Number(currentInput);
    operandOne=operate(operator, operandOne, operandTwo);
    checkResultSize(operandOne);
    currentInput=`0`;
    gotNum=false;
  }
  //some bout equal sign
  operator=oprStr;
  previousBtnClick=oprStr;
}

function clickEquals(){
  
  playSound();

  if(operandOne==undefined && operandTwo==undefined){
    calcDisplay.innerHTML=currentInput;
  }
  else if(operandOne==undefined){
    operandOne=Number(currentInput);
    operandOne=operate(operator, operandOne, operandTwo)
    checkResultSize(operandOne);
  }
  else if(gotNum==false && operandTwo==undefined){
    operandTwo=operandOne;
    operandOne=operate(operator, operandOne, operandTwo);
    checkResultSize(operandOne);
  }
  else if(operandTwo==undefined)
  {
    operandTwo=Number(currentInput);
    operandOne=operate(operator, operandOne, operandTwo)
    checkResultSize(operandOne);
  }
  else{
    operandOne=operate(operator, operandOne, operandTwo)
    checkResultSize(operandOne);
  }
  
  
  previousBtnClick="=";
}

function checkResultSize(result){
  let resultStr=result.toString();

  if(resultStr.length>maxNumLength){
    if(result>9999999999999){
      calcDisplay.innerHTML="9999999999999";
    }
    else if(result<0.00000000001){
      calcDisplay.innerHTML="0.00000000000";
    }
    else{
      calcDisplay.innerHTML=resultStr.slice(0, maxNumLength);
    }
    currentInput=calcDisplay.innerHTML;
  }
  else{
    calcDisplay.innerHTML=result;
    currentInput=result;
  }
}

function click_AC(){
  playSound();
  previousBtnClick=undefined;
  operandOne=undefined;
  operandTwo=undefined;
  currentInput=`0`;
  operator="";
  gotNum=false;
  calcDisplay.innerHTML=`0`;
  zeroManual=false;
}

function click_DEL(){
  playSound();
  let str=currentInput.toString();
  currentInput=str.substring(0, str.length-1);
  if(currentInput.length==0)
  {
    currentInput=`0`;
  }
  if(operandOne!=undefined)
  {
    operandOne=Number(currentInput);
  }
  console.log(currentInput);
  calcDisplay.innerHTML=currentInput;

  previousBtnClick="DEL";
}

function clickFloat(){
  playSound();
  if(currentInput.includes(".")){
    currentInput=currentInput
    calcDisplay.innerHTML=currentInput;
  }

  else if(currentInput.length!=maxNumLength){
    currentInput+=".0";
    calcDisplay.innerHTML=currentInput;
  }
  console.log("current input "+currentInput);
  console.log(currentInput[currentInput.length-2], currentInput[currentInput.length-1]);
}
  
function operate(op, num1, num2){
  let result=0;
  switch(op){
    case "+":
      result=addNumbers(num1, num2);
      break;
    case "-":
      result=subtractNumbers(num1,num2);
      break;
    case "*":
      result=multiplyNumbers(num1,num2);
      break;
    case "/":
      result=divideNumbers(num1,num2);
      break;
    default:
      result="you got the wrong house fool";
      break
  }
  return result;
}

function addNumbers(a,b){
  return a+b;
}

function subtractNumbers(a, b){
  return a-b;
}

function multiplyNumbers(a,b){
  return a*b;
}

function divideNumbers(a,b){
  if (b==0)
  {
    return undefined;
  }
  return a/b;
}

//https://www.ascii-code.com/
document.addEventListener("keydown", logKey);
function logKey(e){
  console.log(e.key);
  let button=calcButtonsValue.indexOf(e.key);

  if(e.key===' '){
    e.preventDefault();
  }

  if(e.key==='Enter'){
    e.preventDefault();
    clickEquals();
  }
  
  else if(e.key.charCodeAt(0)<58 && e.key.charCodeAt(0)>47){
    clickNumber(e.key);
    calcButtons[button].classList.add(`pressed`);
  }
  else if(e.key=="+"|| e.key=="-"|| e.key==="/"|| e.key=="*"){
    console.log(e.key);
    clickOperator(e.key);
    calcButtons[button].classList.add(`pressed`);
  }
  // else if(e.key=="="|| e.key=="Enter"){
  //   clickEquals(e.key);
  //   calcButtons[calcButtonsValue.indexOf("=")].classList.add(`pressed`);
  // }
  else if(e.key=="Backspace"|| e.key=="Delete"){
    click_DEL(e.key);
    calcButtons[calcButtonsValue.indexOf(`DEL`)].classList.add(`pressed`);
  }
  else if(e.key=="."){
    clickFloat(e.key);
    calcButtons[button].classList.add(`pressed`);
  }
  else if(e.key=="m" || e.key=='M'){
    muteSound();
  }
  else if(e.key=="Escape"){
    reload();
  }
  else if(e.key=="h" || e.key=='H'){
    openHelp();
  }
}

function reload(){
  setTimeout(() => window.location.reload()); //dont know why
}

document.addEventListener("keyup", logKeyUp);
function logKeyUp(e){
  let button=calcButtonsValue.indexOf(e.key);

  if (e.key==calcButtonsValue[button]){

    calcButtons[button].classList.remove(`pressed`);
  }

  if (e.key=="Enter"|| e.key=="="){
    calcButtons[calcButtonsValue.indexOf("=")].classList.remove(`pressed`)
  }
  if(e.key=="Backspace"|| e.key=="Delete"){
    click_DEL(e.key);
    calcButtons[calcButtonsValue.indexOf(`DEL`)].classList.remove(`pressed`);
  }
}
