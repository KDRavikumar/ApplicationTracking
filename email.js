const mysql = require("mysql2");
const express = require("express");
const app = express();
const multer = require("multer");
const path = require("path");
const {con} = require("./sql")
const { validateStudent, usedEmail } = require("./middleware");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "frontend/public/uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });





app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// app.engine("ejs", ejsMate);
// app.use(methodOverride("_method"));
// app.use(upload.array())
app.use(express.static(path.join(__dirname, "/public")));

// con.query("select * from student", function (err, result, fields) {
//   if (err) {
//     throw err;
//   }
//   console.log(result);
//   console.log(fields);
// });

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "./views/form.html"));
});

app.post(
  "/",
  upload.fields([
    { name: "disabledCertificate", maxCount: 1 },
    { name: "casteCertificate", maxCount: 1 },
    { name: "photograph", maxCount: 1 },
    { name: "lor", maxCount: 1 },
    { name: "documents", maxCount: 1 },
  ]),
  validateStudent,
  usedEmail,
  async (req, res) => {
    // res.send("validated");
    console.log("entered");
    let newStudent = req.body;
    if (req.body.certificateNo == undefined || req.body.certificateNo == null) {
      newStudent.certificateNo = "notGiven";
    }

    if (req.files) {
      if (req.files.disabledCertificate) {
        let url = req.files.disabledCertificate[0].path;
        newStudent.disabledCertificate = url;
      } else {
        newStudent.disabledCertificate = "notfound";
      }
      if (req.files.casteCertificate) {
        let url = req.files.casteCertificate[0].path;
        newStudent.casteCertificate = url;
      } else {
        newStudent.casteCertificate = "notfound";
      }
      if (req.files.photograph) {
        let url = req.files.photograph[0].path;
        newStudent.photograph = url;
      } else {
        newStudent.photograph = "notfound";
      }
      if (req.files.lor) {
        let url = req.files.lor[0].path;
        newStudent.lor = url;
      } else {
        newStudent.lor = "notfound";
      }
      if (req.files.documents) {
        let url = req.files.documents[0].path;
        newStudent.documents = url;
      } else {
        newStudent.documents = "notfound";
      }
    } else {
      newStudent.disabledCertificate = "notfound";
      newStudent.casteCertificate = "notfound";
      newStudent.photograph = "notfound";
      newStudent.lor = "notfound";
      newStudent.documents = "notfound";
    }
    let statement = `INSERT INTO student (fullname, fathername, dob, email, gender, category, physicallyDisabled, certificateNo, mobileNo, alternatemobileNo, correspondenceAddress, permanentAddress, marks10th, marks12th, percentage, yearAndSem, branch, collegeName, collegeType, duration, achievements, otherQualifications, researchTraining, domicile, photoId, physicallyDisabliedCertificate, casteCertificate, photograph, lor, documents,  dateOfApply) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;

    con.query(
      statement,
      [
        newStudent.fullName,
        newStudent.fatherName,
        newStudent.dob,
        newStudent.email,
        newStudent.gender,
        newStudent.category,
        newStudent.disability,
        newStudent.certificateNo,
        JSON.stringify(newStudent.mobile),
        JSON.stringify(newStudent.alternateMobileNo),
        newStudent.correspondenceAddress,
        newStudent.permanentAddress,
        JSON.stringify(newStudent.marks10th),
        JSON.stringify(newStudent.marks12th),
        JSON.stringify(newStudent.percentage),
        newStudent.yearAndSem,
        newStudent.branch,
        newStudent.collegename,
        newStudent.college,
        newStudent.duration,
        newStudent.achievements,
        newStudent.otherQualifications,
        newStudent.research,
        newStudent.Domicile,
        newStudent.photoId,
        JSON.stringify(newStudent.disabledCertificate),
        JSON.stringify(newStudent.casteCertificate),
        JSON.stringify(newStudent.photograph),
        JSON.stringify(newStudent.lor),
        JSON.stringify(newStudent.documents),
        Date.now(),
      ],
      (error, results) => {
        if (error) throw error;
        console.log("success");
        console.log(results);
      }
    );
    console.log(newStudent);
    res.sendFile(path.join(__dirname, "./views/form.html"));
  }
);
app.listen(8080, () => {
  console.log("app started listening");
});
