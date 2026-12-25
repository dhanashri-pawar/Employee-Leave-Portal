Employee Leave & Approval Portal

A full-stack HR workflow web application built using Java (Spring Boot), React.js, and MySQL to manage employee leave applications and manager approvals.

Tech Stack

• Backend: Java, Spring Boot, Spring Data JPA, RESTful APIs
• Frontend: React.js, JavaScript (ES6+), HTML5, CSS3
• Database: MySQL (Relational Schema with Foreign Keys)

Key Features

• Leave Submission: Employees can submit leave requests with leave type, start date, end date, and reason.
• Date & Input Validation: Prevents invalid date ranges (endDate < startDate) and empty fields on the server side.
• Manager Approval Workflow: Switch between Employee and Manager views to approve or reject pending requests in real time.
• Relational Database Design: Links employees and leave_requests tables using foreign key constraints.
