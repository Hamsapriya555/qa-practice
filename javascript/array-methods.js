const testCases = [
    { id: 1, name: "Login", status: "Pass" },
    { id: 2, name: "Register", status: "Fail" },
    { id: 3, name: "Logout", status: "Pass" },
    { id: 4, name: "Payment", status: "Fail" },
    { id: 5, name: "Search", status: "Pass" }
];

// filter()
const passed = testCases.filter(
    test => test.status === "Pass"
);

const failed = testCases.filter(
    test => test.status === "Fail"
);

// map()
const names = testCases.map(test => test.name);

// find()
const payment = testCases.find(
    test => test.name === "Payment"
);

// reduce()
const totalPassed = testCases.reduce(
    (count, test) =>
        count + (test.status === "Pass" ? 1 : 0),
    0
);

console.log("Total tests:", testCases.length);
console.log("Passed:", passed.length);
console.log("Failed:", failed.length);
console.log("Test names:", names);
console.log("Payment test:", payment);
console.log("Total passed:", totalPassed);

// forEach()
testCases.forEach(test => {
    console.log(`${test.name}: ${test.status}`);
});