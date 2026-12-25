CREATE DATABASE IF NOT EXISTS leave_portal_db;
USE leave_portal_db;

DROP TABLE IF EXISTS leave_requests;
DROP TABLE IF EXISTS employees;

CREATE TABLE employees (
    emp_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    department VARCHAR(60) NOT NULL,
    role VARCHAR(30) NOT NULL DEFAULT 'EMPLOYEE'
);

CREATE TABLE leave_requests (
    request_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    emp_id BIGINT NOT NULL,
    leave_type VARCHAR(40) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason VARCHAR(255) NOT NULL,
    status VARCHAR(25) NOT NULL DEFAULT 'Pending',
    CONSTRAINT fk_employee FOREIGN KEY (emp_id) REFERENCES employees(emp_id) ON DELETE CASCADE
);

-- Seed data for testing Employee and Manager workflows
INSERT INTO employees (full_name, department, role) VALUES
('Bhagyashri Pawar', 'Software Engineering', 'EMPLOYEE'),
('Rohan Kulkarni', 'Engineering Operations', 'MANAGER');

INSERT INTO leave_requests (emp_id, leave_type, start_date, end_date, reason, status) VALUES
(1, 'Sick Leave', '2026-11-10', '2026-11-11', 'Viral fever recovery', 'Approved'),
(1, 'Casual Leave', '2026-12-28', '2026-12-29', 'Family function in Pune', 'Pending');
