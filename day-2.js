// Practice task  Your turn

// Build a number classification program using JavaScript.

// Requirements:
// 1. Declare a variable number and assign it a value.
// 2. Check whether the number is positive, negative, or zero using if-else.
// 3. Print all numbers from 1 to that number using a for loop.
// 4. Skip even numbers using continue.
// 5. Stop the loop when the number reaches 7 using break.

let number=11
if(number>0){
    console.log("Positive")
}
else if(number<0){
    console.log("Negative")
}
else{
    console.log("Zero")
}
for(let i=1;i<=number;i++){
    if(i%2==0){
        continue
    }
    if(i==7){
        break
    }
    console.log(i);
}

// Next small task
// Level 2
//  Build a simple multiplication table generator.

// Requirements:
// 1. Declare a variable number = 5.
// 2. Use a for loop to generate its multiplication table.
// 3. Print the table from 1 to 10.
// 4. Use template literals for output.
// Example output:

number=5;
for(let i=1;i<=10;i++) {
    console.log(`${number}*${i}=${number*i}`);
}