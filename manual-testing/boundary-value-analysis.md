# Boundary Value Analysis

Requirement: Age must be between 18 and 60 inclusive.

| Test ID | Input | Expected Result |
|---|---|---|
| BVA01 | 17 | Reject |
| BVA02 | 18 | Accept |
| BVA03 | 19 | Accept |
| BVA04 | 59 | Accept |
| BVA05 | 60 | Accept |
| BVA06 | 61 | Reject |

## Equivalence Partitioning

- Invalid partition: Below 18
- Valid partition: 18–60
- Invalid partition: Above 60

## Severity and Priority Exercise

| Defect | Severity | Priority |
|---|---|---|
| Payment fails for all users | Critical | High |
| Slightly blurred logo | Low | Low |
| Incorrect invoice total | High | High |
| Spelling mistake in footer | Low | Low |

Actual severity and priority may depend on business requirements.