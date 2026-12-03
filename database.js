import Database from 'better-sqlite3'
const db = new Database('app.db');

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS employees (
    employeeId INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(40) NOT NULL,
    status VARCHAR(10) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'sick', 'on break')),
    password VARCHAR NOT NULL,
    role VARCHAR NOT NULL
  );

  CREATE TABLE IF NOT EXISTS checklist (
    checklistId INTEGER PRIMARY KEY AUTOINCREMENT,
    task VARCHAR NOT NULL
  );

  CREATE TABLE IF NOT EXISTS jobs (
    jobId INTEGER PRIMARY KEY AUTOINCREMENT,
    address VARCHAR NOT NULL,
    date DATE NOT NULL
  );

  CREATE TABLE IF NOT EXISTS job_employees (
    jobId INTEGER NOT NULL,
    employeeId INTEGER NOT NULL,
    PRIMARY KEY (jobId, employeeId),
    FOREIGN KEY (jobId) REFERENCES jobs(jobId) ON DELETE CASCADE,
    FOREIGN KEY (employeeId) REFERENCES employees(employeeId) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS job_checklist (
    jobId INTEGER NOT NULL,
    checklistId INTEGER NOT NULL,
    completed VARCHAR(10) NOT NULL DEFAULT 'not done' CHECK (completed IN ('not done', 'pending', 'approved')),
    PRIMARY KEY (jobId, checklistId),
    FOREIGN KEY (jobId) REFERENCES jobs(jobId) ON DELETE CASCADE,
    FOREIGN KEY (checklistId) REFERENCES checklist(checklistId) ON DELETE CASCADE
  );
`)

const employeeCount = db
   .prepare('SELECT COUNT(*) AS count FROM employees')
   .get().count

if (employeeCount === 0) {

   db.exec(`
  BEGIN;

  INSERT INTO employees (employeeId, name, status, password, role) VALUES
    (1, 'Morgan Manager', 'open', 'demo123', 'manager'),
    (2, 'Alex Cleaner',   'open', 'demo123', 'cleaner'),
    (3, 'Bailey Cleaner', 'on break', 'demo123', 'cleaner'),
    (4, 'Casey Cleaner',  'sick', 'demo123', 'cleaner'),
    (5, 'Drew Cleaner',   'open', 'demo123', 'cleaner'),
    (6, 'Evan Cleaner',   'on break', 'demo123', 'cleaner'),
    (7, 'Frankie Cleaner', 'sick', 'demo123', 'cleaner'),
    (8, 'Gray Cleaner',   'open', 'demo123', 'cleaner');

  INSERT INTO jobs (jobId, address, date) VALUES
    (1, '10 Oak Street', '2026-11-29'),
    (2, '25 Pine Avenue', '2026-12-12'),
    (3, '8 Cedar Road', '2026-12-23'),
    (4, '7 Winter Road', '2026-11-29');

  INSERT INTO checklist (checklistid, task) VALUES
    (1, 'Clean kitchen'),
    (2, 'Clean bathrooms'),
    (3, 'Vacuum floors'),
    (4, 'Dust surfaces'),
    (5, 'Mop floors'),
    (6, 'Empty bins'),
    (7, 'Wipe windows'),
    (8, 'Clean appliances'),
    (9, 'Check all rooms');

  INSERT INTO job_checklist (jobId, checklistId, completed) VALUES
    (1, 1, 'approved'), (1, 2, 'pending'), (1, 3, 'not done'),
    (2, 4, 'not done'), (2, 5, 'not done'), (2, 6, 'not done'),
    (3, 7, 'not done'), (3, 8, 'not done'), (3, 9, 'not done');

  INSERT INTO job_employees (jobId, employeeId) VALUES
    (1, 2), (1, 3),
    (2, 4), (2, 5),
    (3, 6), (3, 7);

  COMMIT;
`)
}


export default db
