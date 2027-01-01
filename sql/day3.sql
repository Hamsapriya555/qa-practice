CREATE TABLE departments (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE employees (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(100),
    dept_id INT,
    salary DECIMAL(10,2),
    joined_on DATE
);

INSERT INTO departments VALUES
(1, 'Engineering'),
(2, 'QA'),
(3, 'HR'),
(4, 'Finance'),
(5, 'Marketing');

INSERT INTO employees VALUES
(1, 'Asha', 'asha@example.com', 1, 50000, '2025-01-10'),
(2, 'Rahul', 'rahul@example.com', 2, 40000, '2025-03-15'),
(3, 'Priya', 'priya@example.com', 2, 45000, '2024-06-20'),
(4, 'Kiran', 'kiran@example.com', 1, 60000, '2026-01-05'),
(5, 'Sneha', 'sneha@example.com', 3, 35000, '2024-08-12'),
(6, 'Arjun', 'arjun@example.com', 2, 42000, '2025-07-01'),
(7, 'Divya', 'divya@example.com', 4, 48000, '2026-02-10'),
(8, 'Ravi', 'ravi@example.com', 1, 55000, '2025-11-20'),
(9, 'Meera', 'meera@example.com', 2, 47000, '2026-04-01'),
(10, 'Varun', 'varun@example.com', 99, 38000, '2025-09-15');

SELECT * FROM employees;

SELECT *
FROM employees
WHERE joined_on >= '2025-01-01'
ORDER BY joined_on DESC;


SELECT d.name, COUNT(e.id) AS employee_count
FROM departments d
INNER JOIN employees e
ON d.id = e.dept_id
GROUP BY d.id, d.name
HAVING COUNT(e.id) > 2;

SELECT d.name, COUNT(e.id) AS employee_count
FROM departments d
LEFT JOIN employees e
ON d.id = e.dept_id
GROUP BY d.id, d.name
ORDER BY d.id;

SELECT e.id, e.name, e.dept_id
FROM employees e
LEFT JOIN departments d
ON e.dept_id = d.id
WHERE d.id IS NULL;

SELECT email, COUNT(*)
FROM employees
GROUP BY email
HAVING COUNT(*) > 1;

SELECT *
FROM employees
WHERE salary BETWEEN 40000 AND 50000;

SELECT AVG(salary)
FROM employees;