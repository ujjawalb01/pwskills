class Calculator{
    add(a,b){
        return a+b;
    }
    substract(a,b){
        return a-b;
    }
    multiply(a,b){
        return a*b;
    }
    divide(a,b){
        if(b==0){
            throw new Error("Division by zero is not allowed.");
        }
        return a/b;
    }
}

const calc = new Calculator();
calc.add(5, 3); 
calc.substract(5, 3); 
calc.multiply(5, 3); 
calc.divide(5, 3); 
