//calculator
let calcDisplay=document.getElementById('calculatorDisplay');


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
};

function subtractNumbers(a, b){
  return a-b;
};

function multiplyNumbers(a,b){
  return a*b;
};

function divideNumbers(a,b){
  if (b==0)
  {
    return undefined;
  }
  return a/b;
}



console.log(operate("/", 1, 2));

let calcBtn=document.getElementsByClassName("calculatorBtn");
let txt=[];

for (i=0; i<calcBtn.length; i++)
{
  calcBtn[i].addEventListener('click', alertClick);
  txt[i]=calcBtn[i].innerHTML;
}

let newNum=true;
let count=0;
let a=0;
let b=0;
let opr="";
function alertClick()
{
  //alert(event.target.innerHTML)
  
  //alert("mouse clicked");
  if (newNum==true && Number(event.target.innerHTML))
  {
    calcDisplay.innerHTML=event.target.innerHTML;
    newNum=false;
  }

  else if (event.target.innerHTML=="+" ||
      event.target.innerHTML=="-" ||
      event.target.innerHTML=="*" ||
      event.target.innerHTML=="/"){
    
    if(count==0)
    {
    a=Number(calcDisplay.innerHTML);
    opr=event.target.innerHTML;
    console.log(typeof opr);
    //alert(a);
    }
    
    if(count>0)
    {
      b=Number(calcDisplay.innerHTML);
      //console.log(a, b, opr);
      a=operate(opr, a, b);
      calcDisplay.innerHTML=a;
      opr=event.target.innerHTML;
    }
    count++;
    newNum=true;
    //alert(a);
    //operate(opr, a, b);
  }

  else if (Number(event.target.innerHTML))
  {
    calcDisplay.innerHTML+=event.target.innerHTML;
  }

  
console.log(newNum)
}



/*
make event listener on click
*/
