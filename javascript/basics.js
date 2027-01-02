// Variables and data types
const testerName = "QA Engineer";
let totalTests = 10;
let passedTests = 8;
let failedTests = 2;

console.log("Tester:", testerName);

// Function
function calculatePassRate(passed, total) {
    return (passed / total) * 100;
}

console.log("Pass rate:", calculatePassRate(
    passedTests, totalTests
) + "%");

// Conditional statement
if (failedTests === 0) {
    console.log("All tests passed");
} else {
    console.log("Some tests failed");
}

// Array
const browsers = ["Chrome", "Firefox", "Safari"];

for (const browser of browsers) {
    console.log("Testing on:", browser);
}

// Object
const testCase = {
    id: "TC001",
    title: "Verify login",
    expected: "Login successful",
    status: "Pass"
};

console.log(testCase);

// Arrow function
const validateStatus = (actual, expected) => {
    return actual === expected;
};

console.log("API Test:", validateStatus(200, 200));