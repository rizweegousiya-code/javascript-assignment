

// question  1 basic calculater 

let x = 4;
let y = 7;

console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);

// question 2  swap two numbers.

let a = 20;
let b = 10;

console.log("before swapping:");
console.log("a =", a);
console.log("b =", b);

let temp = a;
a = b;
b = temp;

console.log("after swapping:");
console.log("a =", a);
console.log("b =", b);

//question 3 students marks

let math = 80;
let science = 90;
let english = 85;

let Total = math + science + english;
let Average = Total / 3;
let percentage = (Total / 300) * 100;

console.log("Total marks:", Total);
console.log("Average:", Average);
console.log("Percentage:", percentage + "%");


//question 4 shopping bill

let price = 500;
let quantity = 3;

let originalbill = price * quantity;
console.log("originalbill:", originalbill);

let discount = (originalbill) * 10 / 100;
console.log("Discount:", discount);

let finalbill = originalbill - discount;

console.log("FINAL BILL:", finalbill);

// question 5 Area Calculator

let length = 20;
let breadth = 14;

let perimeter = 2 * (length + breadth);
let Area = length * breadth;


console.log("Perimeter of rectangle:", perimeter)
console.log("Area of rectangle:", Area);

// question 6  Even Or Odd 

let number = 10;
if (number % 2 === 0) {
    console.log("Even number");

} else {
    console.log("odd number");

}

//question 7 Positive , Negative , Zero

let num = -10;

if (num > 0) {
    console.log("Number is POSITIVE");
} else if (num < 0) {
    console.log("Number is NEGATIVE");
} else {
    console.log("Number is Zero");
}



// question 8  Greater Number equal

let firstNumber = 30;
let secondNumber = 50;

if (firstNumber > secondNumber){console.log("First number is greater");
} else if (firstNumber < secondNumber) {
    console.log("Second number is greater");

} else {
    console.log("Both numbers are equal");

}

// // question 9 Largest of three numbers

let firstnumber = 20;
let secondnumber = 45;
let thirdnumber = 30;

if (firstnumber > secondnumber && firstnumber > thirdnumber) {
    console.log("First number is the largest");
} else if (secondnumber > firstnumber && secondnumber > thirdnumber) {
    console.log("Second number is greatest");

} else {
    console.log("Third number is greatest");

}

// // question 10 voting eligibilty

let ages = 10;

if (ages >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible to Vote");
}


//question 11 driving eligibilty and license


let age2 = 23;
let licence = true;

if (age2 >= 18 && licence === true) {
    console.log("He / She can drive");

} else {
    console.log("He / she can't drive");
}

//question 12 number range 

let number1 = 17;

if (number1 >= 10 && number1 <= 100) {
    console.log("Number is between 10 and 100");

} else {
    console.log("Number is not between 10 and 100");

}


// question 13 Student Grade

let percentages = 85;

if (percentages < 0 || percentages > 100) {
    console.log("Percentage is invalid");

} else if (percentages >= 90) {
    console.log("Grade A");

} else if (percentages >= 80) {
    console.log("Grade B");
} else if (percentages >= 60) {
    console.log("Grade C");
} else if (percentages >= 50) {
    console.log("Grade D");
} else if (percentages >= 40) {
    console.log("Grade E");
} else {
    console.log("Grade F");
}

// QUESTION 14 student result

let gk = 80;
let IT = 67;
let sst = 78;

if (gk <= 40 || IT <= 40 || sst <= 40) {
    console.log("Result : Fail");

} else {

    let average = (gk + IT + sst) / 3;
    console.log("Average", average);


    if (average >= 75) {
        console.log("Distinction");

    } else if (average >= 60) {
        console.log("First Division");

    } else if (average >= 50) {
        console.log("Second Division");

    } else {
        console.log("Pass");

    }
}

// question 15 Electricity Bill

let units = 250;
let BILL;

if (units <=100){
    BILL = units * 5;
} else if (units <=200){
    BILL = (100 * 5) + ((units - 100) * 7);
} else {
    BILL = (100*5) + (100 * 7) + ((units - 200)* 10)
}

console.log("Elictricity bill:" , BILL);


//question 16 SIMPLE LOGIN

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login successful");
    
} else {
    console.log("password incorrect");
    
}

// question 17 salary and bonus

let salary = 500000
let experience = 6;
let bonus;


if (experience >=10){
    bonus = salary * 20/100;
} else if(experience >=5){
    bonus = salary * 10/100;
}else if (experience >=2){
    bonus = salary * 5/100;
}else {
    bonus = 0;
}

let finalsalary = salary + bonus
console.log("Salary:" ,salary);
console.log("Bonus:" ,bonus);
console.log("Final salary:" , finalsalary);


// question 18 catagory display according age

let age18 = 25;

if (age18 < 0) {
    console.log("Invalid age");
    
}else if(age18 <=12) {
    console.log("child");
    
}else if(age18 <=19) {
    console.log("Teenager");
    
}else if(age18 <=59) {
    console.log("Adult");
    
}else {
    console.log("Senior Citizen");
    
}

//question 19 day of the week

let day = 4;

switch (day) {
    case 1:
        console.log("Monday"); break;
     case 2:
        console.log("Tuesday"); break;   
     case 3:
        console.log("Wednesday"); break;  
     case 4:
        console.log("Thursday"); break;
     case 5:
        console.log("Friday"); break;
     case 6:
        console.log("Saturday"); break;
     case 7:
        console.log("Sunday"); break;
    default:
        console.log("Invalid day");
        
                          
}

//question 20 

// Q20. Simple Calculator

let num1 = 20;
let num2 = 5;
let operator = "*";

switch (operator) {
    case "+":
        console.log(num1 + num2);
        break;
    case "-":
        console.log(num1 - num2);
        break;
    case "*":
        console.log(num1 * num2);
        break;
    case "/":
        if (num2 === 0) {
            console.log("Cannot divide by zero");
        } else {
            console.log(num1 / num2);
        }
        break;
    case "%":
        console.log(num1 % num2);
        break;
    default:
        console.log("Invalid operator");
}


// Q21. Month Name

let month = 5;

switch (month) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    case 6:
        console.log("June");
        break;
    case 7:
        console.log("July");
        break;
    case 8:
        console.log("August");
        break;
    case 9:
        console.log("September");
        break;
    case 10:
        console.log("October");
        break;
    case 11:
        console.log("November");
        break;
    case 12:
        console.log("December");
        break;
    default:
        console.log("Invalid month");
}


// Q22. Menu-Based Calculator

let choice = 1;
let n1 = 20;
let n2 = 5;

switch (choice) {
    case 1:
        console.log(n1 + n2);
        break;
    case 2:
        console.log(n1 - n2);
        break;
    case 3:
        console.log(n1 * n2);
        break;
    case 4:
        if (n2 === 0) {
            console.log("Cannot divide by zero");
        } else {
            console.log(n1 / n2);
        }
        break;
    case 5:
        console.log(n1 % n2);
        break;
    default:
        console.log("Invalid choice");
}


// Q23. Traffic Signal

let signal = "red";

switch (signal) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Wait");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid signal");
}


// Q24. ATM Transaction

let balance = 10000;
let withdrawAmount = 3000;

if (withdrawAmount <= 0) {
    console.log("Invalid withdrawal amount");
} else if (withdrawAmount > balance) {
    console.log("Insufficient balance");
} else {
    balance = balance - withdrawAmount;
    console.log("Withdrawal successful");
    console.log("Remaining balance:", balance);
}


// Q25. Movie Ticket System

let age = 25;
let numberOfTickets = 3;
let ticketprice;

if (age < 12) {
    ticketprice = 100;
} else if (age <= 59) {
    ticketprice = 200;
} else {
    ticketprice = 120;
}

let total = ticketprice * numberOfTickets;

console.log("Total:", total);


// Q26. Restaurant Menu

let foodChoice = 2;
let foodquantity = 3;
let foodPrice;

switch (foodChoice) {
    case 1:
        foodPrice = 150;
        break;
    case 2:
        foodPrice = 250;
        break;
    case 3:
        foodPrice = 180;
        break;
    case 4:
        foodPrice = 120;
        break;
    default:
        console.log("Invalid choice");
}

if (foodChoice >= 1 && foodChoice <= 4) {
    console.log("Total:", foodPrice * foodquantity);
}


// Q27. Electricity Bill + Discount

let UNITS = 250;
let bill;

if (UNITS <= 100) {
    bill = UNITS * 5;
} else if (UNITS <= 200) {
    bill = (100 * 5) + ((UNITS - 100) * 7);
} else {
    bill = (100 * 5) + (100 * 7) + ((UNITS - 200) * 10);
}

let billdiscount;

if (bill >= 2000) {
    billdiscount = bill * 10 / 100;
} else {
    billdiscount = 0;
}

let finalBill = bill - billdiscount;

console.log("Units:", units);
console.log("Original Bill:", bill);
console.log("Discount:", billdiscount);
console.log("Final Bill:", finalBill);


// Q28. Simple ATM Menu

let atmChoice = 1;
let atmBalance = 10000;
let amount = 2000;

switch (atmChoice) {
    case 1:
        console.log("Balance:", atmBalance);
        break;

case 2:
        atmBalance = atmBalance + amount;
        console.log("Deposit successful");
        console.log("Balance:", atmBalance);
        break;

    case 3:
        if (amount > atmBalance) {
            console.log("Insufficient balance");
        } else {
            atmBalance = atmBalance - amount;
            console.log("Withdrawal successful");
            console.log("Balance:", atmBalance);
        }
        break;

    case 4:
        console.log("Goodbye");
        break;

    default:
        console.log("Invalid choice");
}


// Q29. Number Classification

let number2 = 150;

if (number2 > 0) {
    console.log("Positive");
} else if (number2 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

if (number2 % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

if (number2 > 100) {
    console.log("Greater than 100");
} else if (number2 < 100) {
    console.log("Less than 100");
} else {
    console.log("Equal to 100");
}


// Q30. Student Result System

let studentName = "Rahul";
let rollNumber = 101;
let mathMarks = 85;
let scienceMarks = 78;
let englishMarks = 92;

let totalMarks = mathMarks + scienceMarks + englishMarks;
let studentpercentage = totalMarks / 3;
let grade;

if (studentpercentage >= 90) {
    grade = "A";
} else if (studentpercentage >= 80) {
    grade = "B";
} else if (studentpercentage >= 70) {
    grade = "C";
} else if (studentpercentage >= 60) {
    grade = "D";
} else if (studentpercentage >= 40) {
    grade = "E";
} else {
    grade = "F";
}

let result;

if (mathMarks >= 40 && scienceMarks >= 40 && englishMarks >= 40) {
    result = "PASS";
} else {
    result = "FAIL";
}

console.log("-------------------------");
console.log("STUDENT RESULT");
console.log("-------------------------");


console.log("Name :", studentName);
console.log("Roll No :", rollNumber);


console.log("Math :", mathMarks);
console.log("Science :", scienceMarks);
console.log("English :", englishMarks);


console.log("Total :", totalMarks);
console.log("Percentage :", studentpercentage + "%");
console.log("Grade :", grade);
console.log("Result :", result);
console.log("-------------------------");