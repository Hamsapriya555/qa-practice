# Day 6 - Login Test Cases

## Preconditions

- Login page is accessible.
- A registered test account exists.
- Assumed password length: 8-16 characters.

## Test Cases

| ID | Scenario | Test Data | Expected Result | Type |
|---|---|---|---|---|
| TC01 | Valid login | Valid email and password | Dashboard opens | Positive |
| TC02 | Incorrect password | Wrong password | Login rejected | Negative |
| TC03 | Unregistered email | Unknown email | Login rejected | Negative |
| TC04 | Empty email | Blank email | Required field error | Negative |
| TC05 | Empty password | Blank password | Required field error | Negative |
| TC06 | Invalid email | userexample.com | Validation error | Negative |
| TC07 | Below minimum length | 7-character password | Validation error | Boundary |
| TC08 | Minimum valid length | Registered 8-character password | Login successful | Boundary |
| TC09 | Password masking | Valid password | Characters hidden | Functional |
| TC10 | Logout | Authenticated user | Session terminated | Functional |

## Execution Status

All test cases are initially Not Executed.
Record actual results and Pass/Fail status after testing.