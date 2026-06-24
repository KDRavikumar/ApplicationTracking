const mysql = require("mysql2");
const con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Ravi@123",
  database: "mydb",
});

const sql =
  "CREATE TABLE if not exists student(applicationNo int auto_increment primary key,fullname VARCHAR(255),fathername VARCHAR(255),dob DATE,email VARCHAR(255),gender VARCHAR(255),category VARCHAR(255),physicallyDisabled VARCHAR(255),certificateNo VARCHAR(255),mobileNo VARCHAR(255),alternatemobileNo VARCHAR(255),correspondenceAddress VARCHAR(255),permanentAddress VARCHAR(255),marks10th VARCHAR(255),marks12th VARCHAR(255),percentage VARCHAR(255),yearAndSem VARCHAR(255),branch VARCHAR(255),collegeName VARCHAR(255),collegeType VARCHAR(255),duration VARCHAR(255),achievements VARCHAR(255),otherQualifications VARCHAR(255),researchTraining VARCHAR(255),domicile VARCHAR(255),photoId VARCHAR(255),physicallyDisabliedCertificate VARCHAR(255),casteCertificate VARCHAR(255),photograph VARCHAR(255),lor VARCHAR(255),documents VARCHAR(255), applicationStatus VARCHAR(255) default 'new',dateOfApply varchar(255),mentorName VARCHAR(255), selectedMentorName VARCHAR(255), requestedTeacher VARCHAR(255), sendEmail VARCHAR(255) default 'false');"

const mentorTable =
  "CREATE TABLE mentor(mentorNo int auto_increment primary key, name VARCHAR(255), dept VARCHAR(255), email VARCHAR(255), mobileNo VARCHAR(255), password varchar(255))";

const authTable =
  "create table authTable(username varchar(255),employeeId varchar(255),email varchar(255),password varchar(255),dept varchar(255));";
con.connect(function (err) {
  if (err) throw err;
  console.log("connected");
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log("student Table Created");
  });
  con.query(mentorTable, function (err, result) {
    if (err) throw err;
    console.log("mentor table created");
  });
  con.query(authTable, function (err, results) {
    if (err) throw err;
    console.log("table created");
  });
});
