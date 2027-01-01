//Function in js

/*
function greet(){
    console.log("Happy New Year.");
}
greet();
*/

//Function with parameters
/*
function greet(msg){
    console.log(msg);
}
greet("Happy New Year");
greet("Happy birthday!");
*/

//Arrow function
/*
let greet= (msg="Hello") => console.log(msg);
greet("Hey, HI");
greet();
*/

// Practice task Your turn

// Build a Simple Shopping Bill Calculator using JavaScript functions.

// Requirements:
// 1. Create a function calculateTotal() that accepts price and quantity.
// 2. Calculate the total bill.
// 3. Create another function applyDiscount() that accepts the total.
// 4. If the total is greater than or equal to ₹1000, apply a 10% discount.
// 5. Return the final amount.
// 6. Display the final bill using console.log().

console.log("----- Shopping Bill Calculator ------");
const calculateTotal=(price,quantity)=>{
    return quantity*price;
}
const applyDiscount=(total)=>{
    if (total>=1000){
        return total*0.9;
    }
    return total;
}
total=calculateTotal(10,100);
final_price=applyDiscount(total);
console.log(final_price);