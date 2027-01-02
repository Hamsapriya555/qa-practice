async function testAPI() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1"
        );

        const data = await response.json();

        console.log("Status code:", response.status);
        console.log("Response:", data);

        if (response.status === 200) {
            console.log("PASS: Status code validation");
        } else {
            console.log("FAIL: Status code validation");
        }

        if (data.id === 1) {
            console.log("PASS: ID validation");
        } else {
            console.log("FAIL: ID validation");
        }

        if (data.title) {
            console.log("PASS: Title exists");
        } else {
            console.log("FAIL: Title missing");
        }

    } catch (error) {
        console.log("API Error:", error.message);
    }
}

testAPI();