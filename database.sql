-- 1. Users Table
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('student', 'admin')
);

-- 2. Courses Table
CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255),
  description TEXT,
  instructor VARCHAR(100)
);

-- 3. Enrollments Table
CREATE TABLE enrollments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  studentId INT,
  courseId INT,
  enrollmentDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (studentId) REFERENCES users(id),
  FOREIGN KEY (courseId) REFERENCES courses(id)
);

-- 4. Tasks Table
CREATE TABLE tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  courseId INT,
  title VARCHAR(255),
  description TEXT,
  dueDate DATE,
  FOREIGN KEY (courseId) REFERENCES courses(id)
);

-- 5. Task Submissions Table
CREATE TABLE task_submissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  taskId INT,
  studentId INT,
  submissionContent TEXT,
  status ENUM('pending', 'graded') DEFAULT 'pending',
  marks INT DEFAULT 0,
  FOREIGN KEY (taskId) REFERENCES tasks(id),
  FOREIGN KEY (studentId) REFERENCES users(id)
);

-- 6. Attendance Table
CREATE TABLE attendance (
  id INT PRIMARY KEY AUTO_INCREMENT,
  studentId INT,
  courseId INT,
  attendanceDate DATE,
  status ENUM('present', 'absent', 'late'),
  remarks TEXT,
  FOREIGN KEY (studentId) REFERENCES users(id),
  FOREIGN KEY (courseId) REFERENCES courses(id)
);