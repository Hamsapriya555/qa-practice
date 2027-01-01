# Day 6 - Bug Report

## BUG001 - Incorrect Product Images

**Application:** Sauce Demo

**URL:** https://www.saucedemo.com/

**Environment:** Windows, Google Chrome

**Test User:** problem_user

## Preconditions

- Application is accessible.
- User is on the login page.

## Steps to Reproduce

1. Open the Sauce Demo website.
2. Enter username: problem_user.
3. Enter password: secret_sauce.
4. Click the Login button.
5. Observe the product images on the inventory page.

## Expected Result

Each product should display its corresponding
product image.

## Actual Result

The Backpack, Bike Light, T-Shirt and Fleece Jacket
display the same incorrect image of a dog instead
of their respective product images.

## Defect Details

- Bug ID: BUG001
- Defect Type: UI / Functional
- Severity: Medium
- Priority: Medium
- Status: New
- Test Result: Fail
- Reproducibility: Observed in one test execution

## Evidence

![Incorrect product images](screenshots/BUG001.png)