let math = 80;
let science = 90;
let english = 85;
//function to calculate the average of total
function calculateAverage() {
    let total = math + science + english;
    let average = total / 3;
    return average;
};

//function to calculate the assignGrade 
function assignGrade() {
    let average = calculateAverage();
    if (average >= 90) {
        return "A+";
    } else if (average >= 80) {
        return "A";
    } else if (average >= 70) {
        return "B";
    } else if (average >= 60) {
        return "C";
    } else {
        return "Fail";
    }
};
//function pass/fail
function checkResult() {
    let average = calculateAverage();
    if (average >= 60) {
        return "Pass";
    } else {
        return "Fail";
    }
};
console.log(calculateAverage());
console.log(assignGrade());
console.log(checkResult());

//New Rule
//A student fails if any subject is below 50, even if the average is above 60.
if (
    math < 50 ||
    science < 50 ||
    english < 50
) {
    return "fail";
}
