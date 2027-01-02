interface TestCase {
    id: number;
    name: string;
    status: "Pass" | "Fail";
}

const tests: TestCase[] = [
    { id: 1, name: "Login", status: "Pass" },
    { id: 2, name: "Payment", status: "Fail" },
    { id: 3, name: "Logout", status: "Pass" }
];

function calculatePassRate(
    passed: number,
    total: number
): number {
    return (passed / total) * 100;
}

const passed = tests.filter(
    test => test.status === "Pass"
);

console.log("Total tests:", tests.length);
console.log("Passed:", passed.length);

console.log(
    "Pass rate:",
    calculatePassRate(passed.length, tests.length)
        .toFixed(2) + "%"
);

tests.forEach(test => {
    console.log(`${test.name}: ${test.status}`);
});