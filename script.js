// Task 20

// var firstNames = ["Ali", "Bilal"];
// var lastNames = ["Raza", "Khan"];

// for (var i = 0; i < firstNames.length; i++) {
//     for (var j = 0; j < lastNames.length; j++) {
//         console.log(firstNames[i] + " " + lastNames[j]);
//     }
// }



// Task 21


// var city = prompt("Enter your city name:");

// var upperCase = city.toUpperCase();
// var lowerCase = city.toLowerCase();

// console.log("Uppercase: " + upperCase);
// console.log("Lowercase: " + lowerCase);



// Task 22 

// var product = "JavaScript";

// var totalLength = product.length;
// var firstFour = product.slice(0, 4);

// console.log("Total Length: " + totalLength);
// console.log("First Four Characters: " + firstFour);



// Task 23

// var sentence = "I am learning JavaScript programming.";

// var position = sentence.indexOf("JavaScript");

// if (position !== -1) {
//     console.log("Word found at index: " + position);
// } else {
//     console.log("Not found");
// }



// Task 24


// var name = "Abdul";

// var firstCharacter = name.charAt(0);
// var middleCharacter = name.charAt(Math.floor(name.length / 2));
// var lastCharacter = name.charAt(name.length - 1);

// console.log("First Character: " + firstCharacter);
// console.log("Middle Character: " + middleCharacter);
// console.log("Last Character: " + lastCharacter);



// Task 25


// var sentence = "This is a bad day. Bad weather too.";

// var result1 = sentence.replace("bad", "good");

// var result2 = sentence.replaceAll("bad", "good");

// var result3 = sentence.replace(/bad/gi, "good");

// console.log("Original: " + sentence);
// console.log("replace(): " + result1);
// console.log("replaceAll(): " + result2);
// console.log("Case-insensitive: " + result3);




// Mini Assignment A


// var userName = prompt("Enter your name:");

// var cleanName = userName.trim().replace(/\s+/g, " ");

// var formattedName = cleanName
//     .toLowerCase()
//     .replace(/\b\w/g, function(letter) {
//         return letter.toUpperCase();
//     });

// var message = prompt("Enter a message:");

// var cleanMessage = message.trim();

// if (cleanMessage.toLowerCase().includes("spam")) {
//     cleanMessage = cleanMessage.replace(/spam/gi, "***");
// }

// console.log("Formatted Name: " + formattedName);
// console.log("Clean Message: " + cleanMessage);



// Task 26

// var numbers = [4.6, 4.2, -2.5];

// for (var i = 0; i < numbers.length; i++) {
//     console.log("Original: " + numbers[i]);
//     console.log("Round: " + Math.round(numbers[i]));
//     console.log("Floor: " + Math.floor(numbers[i]));
//     console.log("Ceil: " + Math.ceil(numbers[i]));
// }



// Task 27

// var diceRoll = Math.floor(Math.random() * 6) + 1;

// var otp = Math.floor(Math.random() * 100) + 1;

// console.log("Dice Roll: " + diceRoll);
// console.log("Random OTP: " + otp);



// Task 28


var value1 = "45";
// var value2 = "19.99";

// var integerValue = parseInt(value1);
// var decimalValue = parseFloat(value2);

// var result = integerValue + decimalValue;

// console.log("Integer: " + integerValue);
// console.log("Decimal: " + decimalValue);
// console.log("Addition: " + result);



// Task 29


// var stringValue = "120";

// var numberValue = Number(stringValue);

// var newString = numberValue.toString();

// console.log("Original Value: " + stringValue);
// console.log("Original Type: " + typeof stringValue);

// console.log("Converted Value: " + numberValue);
// console.log("Converted Type: " + typeof numberValue);

// console.log("New String: " + newString);
// console.log("New String Type: " + typeof newString);



// Task 30


// var bill = 123.45678;

// var finalBill = bill.toFixed(2);

// console.log("Original Bill: " + bill);
// console.log("Formatted Bill: " + finalBill);
// console.log("Type: " + typeof finalBill);



// Mini Assignment B


// var price = prompt("Enter item price:");
// var quantity = prompt("Enter quantity:");

// var itemPrice = parseFloat(price);
// var itemQuantity = parseInt(quantity);

// var subtotal = itemPrice * itemQuantity;

// var discount = subtotal * 0.10;
// var discountedPrice = subtotal - discount;

// var tax = discountedPrice * 0.05;
// var finalTotal = discountedPrice + tax;

// var luckyCoupon = Math.floor(Math.random() * 10) + 1;

// console.log("Subtotal: " + subtotal.toFixed(2));
// console.log("Discount (10%): " + discount.toFixed(2));
// console.log("Tax (5%): " + tax.toFixed(2));
// console.log("Final Bill: " + finalTotal.toFixed(2));
// console.log("Lucky Coupon: " + luckyCoupon);



// Task 31


// var currentDate = new Date();

// console.log("Current Date and Time: " + currentDate);
// console.log(currentDate);



// Task 32


// var today = new Date();

// var year = today.getFullYear();
// var month = today.getMonth();
// var day = today.getDay();
// var hours = today.getHours();
// var minutes = today.getMinutes();

// console.log("Year: " + year);
// console.log("Month Index: " + month);
// console.log("Day of Week: " + day);
// console.log("Hours: " + hours);
// console.log("Minutes: " + minutes);



// Task 33


// var eventDate = new Date("December 25, 2026");

// var currentDate = new Date();

// var difference = eventDate.getTime() - currentDate.getTime();

// console.log("Event Date: " + eventDate);
// console.log("Difference in Milliseconds: " + difference);



// Task 34 


// var myDate = new Date("January 15, 2026");

// console.log("Original Date: " + myDate);

// myDate.setFullYear(2027);
// myDate.setMonth(5);
// myDate.setDate(20);

// console.log("Updated Date: " + myDate);



// Mini Assignment C


// var month = parseInt(prompt("Enter event month (1-12):"));
// var day = parseInt(prompt("Enter event day (1-31):"));

// var currentYear = new Date().getFullYear();

// var eventDate = new Date(currentYear, month - 1, day);

// var year = eventDate.getFullYear();
// var formattedMonth = String(eventDate.getMonth() + 1).padStart(2, "0");
// var formattedDay = String(eventDate.getDate()).padStart(2, "0");

// var formattedDate = year + "-" + formattedMonth + "-" + formattedDay;

// console.log("Event Date: " + formattedDate);



// Task 35


// function greetStudent() {
//     console.log("Welcome to JavaScript Learning!");
// }

// greetStudent();


// Task 36


// function calculateArea(width, height) {
//     var area = width * height;

//     console.log("Area: " + area);
// }

// calculateArea(10, 5);



// Task 37


// function applyDiscount(price, discountPercent) {
//     var discount = price * discountPercent / 100;

//     var finalPrice = price - discount;

//     return finalPrice;
// }

// var result = applyDiscount(1000, 20);

// console.log("Final Price: " + result);



// Task 38


// var globalVariable = "I am Global";

// function testScope() {
//     var localVariable = "I am Local";

//     console.log(globalVariable);
//     console.log(localVariable);
// }

// testScope();

// console.log(globalVariable);
// console.log(localVariable);



// Task 39


// var day = 3;

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;

//     case 4:
//         console.log("Thursday");
//         break;

//     case 5:
//         console.log("Friday");
//         break;

//     case 6:
//         console.log("Saturday");
//         break;

//     case 7:
//         console.log("Sunday");
//         break;
// }



// Task 40


// var day = 8;

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;

//     case 4:
//         console.log("Thursday");
//         break;

//     case 5:
//         console.log("Friday");
//         break;

//     case 6:
//         console.log("Saturday");
//         break;

//     case 7:
//         console.log("Sunday");
//         break;

//     default:
//         console.log("Invalid day number!");
// }



// Mini Assignment D


// var subject1 = Number(prompt("Enter English marks:"));
// var subject2 = Number(prompt("Enter Mathematics marks:"));
// var subject3 = Number(prompt("Enter Computer marks:"));

// function calculateTotal(mark1, mark2, mark3) {
//     return mark1 + mark2 + mark3;
// }

// function calculatePercentage(totalMarks) {
//     return (totalMarks / 300) * 100;
// }

// var total = calculateTotal(subject1, subject2, subject3);

// var percentage = calculatePercentage(total);

// var grade = Math.floor(percentage / 10);

// console.log("Total Marks: " + total + "/300");
// console.log("Percentage: " + percentage.toFixed(2) + "%");

// switch (true) {
//     case (percentage >= 80):
//         console.log("Grade: A");
//         console.log("Remark: Excellent");
//         break;

//     case (percentage >= 70):
//         console.log("Grade: B");
//         console.log("Remark: Very Good");
//         break;

//     case (percentage >= 60):
//         console.log("Grade: C");
//         console.log("Remark: Good");
//         break;

//     case (percentage >= 50):
//         console.log("Grade: D");
//         console.log("Remark: Pass");
//         break;

//     case (percentage >= 0):
//         console.log("Grade: F");
//         console.log("Remark: Fail");
//         break;

//     default:
//         console.log("Invalid Marks!");
// }



