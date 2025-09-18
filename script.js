//calculator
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

console.log(divideNumbers(0,1));

/*
need 3 variables
  1. number
  2. operator
  3. second number
*/