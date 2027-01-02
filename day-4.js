//Creating an array
fruits=["Apple","Mango","Guava","Dragon Fruit"];
fruits[1]="Ripen Mango"
console.log(fruits[fruits.length-2]);
for(i=fruits.length-1;i>=0;i--){
    console.log(fruits[i]);
}

/*
Your practice task
Beginner task
 Student Marks Array

Create an array and complete these requirements:
1. Create an array containing five subject marks.
2. Print the first subject mark.
3. Print the last subject mark.
4. Update the second subject mark to 95.
5. Print the total number of subjects.
6. Use a for loop to print all marks.
*/
const marks=[90,78,69,60,98];
console.log(`First subject marks:${marks[0]}`);
console.log(`Last subject marks:${marks[marks.length-1]}`);
marks[1]=95;
console.log(`Total number of subjects:${marks.length}`);
for(i=0;i<marks.length;i++){
    console.log(marks[i]);
}
