//calculator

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

/*
need 3 variables
  1. number
  2. operator
  3. second number
*/
