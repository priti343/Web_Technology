const passMarks = 50;
let studentMarks = 38;
if(studentMarks < passMarks){
    const bonus = 2;
    studentMarks = studentMarks + bonus;

}
console.log('Student has failed the exam. But after adding bonus marks, the student has scored: '+ studentMarks);
//console.log("bonus: " + bonus);// ReferenceError say bonus is not defined.
// because we called the  outside the if block and const bouns declared in side the block. that's why.
