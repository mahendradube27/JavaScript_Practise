
// Statement or conditions = to verify conditions
// Statements in TS allows us to execute the different block {....} of code based on different conditions.
/*

1. if 
2. if else
3. if else if - nested if
4. switch 

*/ 

console.log('************************If Statement**************************')

// if - if statement is used to execute the block of code if condition is true,  then only execute code inside if block
// syntax =  if(condition){...code...}


if (5>3){
    console.log('5 is greater than 3')
}

if (5>8){
    console.log('5 is greater than 8')
}

console.log('************************If Else Statement**************************')

// if else - if condition is true then execute code inside if block, if condition is false execute else block code
// syntax =  if(condition){..code..} else {..code..}

if (5>3){
    console.log('5 is greater than 3')
}
else {
    console.log('5 is less than 3')
}

if (5>8){
    console.log('5 is greater than 8')
}
else  {
    console.log('5 is less than 8')
}

console.log('************************If Else If Statement**************************')

// if else if (nested if) - If condition true execute code inside if block, 
// if its false check condition 2 inside if esle block if that true execute if else block, if that also false execute else block
// syntax = if(condition 1){...code...} else if (condition 2){....code....} else {....code....}
// uses in Ranges, data types are different , Logic operators

let marks =51;


if (marks>90){
    console.log("Grade A")
}

else if (marks>=70){
    console.log("Grade B")
}
else if (marks>=50){
    console.log("Grade C")
}
else {
    console.log("Failed")
}

let browser = "chrome";
if (browser === "chrome"){
    console.log("Browser is Chrome")
} else if (browser === "safari"){
    console.log("Browser is Safari")
} else if (browser === "edge"){
    console.log("Browser is Edge")
} else { 
    console.log("Browser is not supported.")
}

console.log('************************Switch Statement**************************')

//Switch - 

/* syntax - 
   Switch(expression){
   Case Value1 :
      // code to executed if expression equal to value1
      break;

    Case Value2 :
      // code to executed if expression equal to Value2
      break;

    Default:
      // code to executed if expression not equal to Value1 & Value2
}
 */

let browserType = "chrome"
switch(browserType){
    case "chrome" :
        console.log("Browser is Chrome")
       break;
 
    case "safari" :
        console.log("Browser is Safari")
    break;
 
    case "edge" :
        console.log("Browser is Edge")
    break;

    default:
        console.log("Browser is not supported.")
      
 }

