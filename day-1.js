// Build a simple Student Result Calculator.

// Requirements:
// 1. Declare student name using const.
// 2. Declare three subject marks using let.
// 3. Calculate the total marks.
// 4. Calculate the average.
// 5. Check whether the student passed (average greater than or equal to 40).
// 6. Display the result using console.log().

const name="Chandu"
let sub1=90
let sub2=80
let sub3=98
const total=(sub1+sub2+sub3)
const avg=total/3;
console.log("Total marks:",total)
console.log("Average:",avg)
if(avg>=40){
     console.log("Status:Passed")
}
else{
    console.log("Status:Fail")
}