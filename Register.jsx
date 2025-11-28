import { useState } from "react";
import "./Register.css";

const Register = () => {
  const [formFields, setFormFields] = useState({
    fname: "",
    lname: "",
    bDate: "",
    email: "",
    mobile: "",
    gender: "",
    bgroup: "",
    caste: "",
    father: "",
    mother: "",
    income: "",
    city: "",
    pin: "",
    state: "",
    country: "",
    sscMarks: "",
    sscYear: "",
    hscMarks: "",
    hscYear: "",
    medium: "",
    course: "",
    branch: "",
  });
  const [formErrors, setFormErrors] = useState({
    fnameError: "",
    lnameError: "",
    bDateError: "",
    emailError: "",
    mobileError: "",
    genderError: "",
    bgroupError: "",
    casteError: "",
    fatherError: "",
    motherError: "",
    incomeError: "",
    cityError: "",
    pinError: "",
    stateError: "",
    countryError: "",
    sscMarksError: "",
    sscYearError: "",
    hscMarksError: "",
    hscYearError: "",
    mediumError: "",
    courseError: "",
    branchError: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      fname, lname, bDate, email, mobile, gender, bgroup,
      caste, father, mother, income, city, pin, state,
      country, sscMarks,sscYear, hscMarks, hscYear,medium,
      course,branch,
    } = formFields;

    let error = {
      fnameError: "", lnameError: "", bDateError: "", emailError: "",
      mobileError: "", genderError: "", bgroupError: "", casteError: "",
      fatherError: "", motherError: "", incomeError: "", cityError: "",
      pinError: "", stateError: "", countryError: "", sscMarksError: "",
      sscYearError: "", hscMarksError: "", hscYearError: "", mediumError: "",
      courseError: "", branchError: "",
    };

    let haveErr=0;

    if (!fname) {
      error.fnameError = "Please Enter First Name";
      haveErr=1;
    }
    if (!lname) {
      error.lnameError = "Please Enter Last Name";
      haveErr=1;
    }
    if (!bDate) {
      error.bDateError = "Please select birth date";
      haveErr=1;
    }
    if (!email || !email.includes("@") || !email.includes(".")) {
      error.emailError = "Please enter valid email";
      haveErr=1;
    }
    if (!mobile || mobile.length!=10) {
      error.mobileError = "Please enter valid mobile number";
      haveErr=1;
    }
    if (!gender) {
      error.genderError = "Please select gender";
      haveErr=1;
    }
    if (!bgroup) {
      error.bgroupError = "Please select blood group";
      haveErr=1;
    }
    if (!caste) {
      error.casteError = "Please select caste";
      haveErr=1;
    }
    if (!father) {
      error.fatherError = "Please enter father name";
      haveErr=1;
    }
    if (!mother) {
      error.motherError = "Please enter mother name";
      haveErr=1;
    }
    if (!income) {
      error.incomeError = "Please enter your annual family income";
      haveErr=1;
    }
    if (!city) {
      error.cityError = "Please enter city name";
      haveErr=1;
    }
    if (!pin || pin.length !== 6) {
      error.pinError = "Please enter pin";
      haveErr=1;
    }
    if (!state) {
      error.stateError = "Please select state";
      haveErr=1;
    }
    if (!country) {
      error.countryError = "Please enter country name";
      haveErr=1;
    }
    if (!sscMarks) {
      error.sscMarksError = "Please enter SSC percentage";
      haveErr=1;
    }
    if (!sscYear) {
      error.sscYearError = "Please enter SSC passing year";
      haveErr=1;
    }
    if (!hscMarks) {
      error.hscMarksError = "Please enter HSC percentage";
      haveErr=1;
    }
    if (!hscYear) {
      error.hscYearError = "Please enter HSC passing year";
      haveErr=1;
    }
    if (!medium) {
      error.mediumError = "Please select medium of schooling";
      haveErr=1;
    }
    if (!course) {
      error.courseError = "Please select course ";
      haveErr=1;
    }
    if (!branch) {
      error.branchError = "Please select branch ";
      haveErr=1;
    }

    setFormErrors(error);
    if (!haveErr) {
      console.log(formFields);

      setFormFields({fname:"",lname:"",bDate:"",email:"",
      mobile:"", gender:"", bgroup:"", caste:"", father:"",
      mother:"", income:"", city:"", pin:"", state:"",
      country:"",sscMarks:"", sscYear:"", hscMarks:"",
      hscYear:"",medium:"", course:"",branch:""})
      
      alert("Form Submitted Sucessfully!")

    } else {
      console.log("Please fill form correctly");
    }
  };
  return (
    <section>
      <div className="container">
        <form onSubmit={handleSubmit} className="inputcontainer">
          <div className="field">
            <label htmlFor="name">First Name</label>
            <input
              type="text"
              name="fname"
              value={formFields.fname}
              onChange={handleChange}
            />
            <p>{formErrors.fnameError}</p>
          </div>
          <div className="field">
            <label htmlFor="name">Last Name</label>
            <input
              type="text"
              name="lname"
              value={formFields.lname}
              onChange={handleChange}
            />
            <p>{formErrors.lnameError}</p>
          </div>
          <div className="field">
            <label htmlFor="name">Date of Birth</label>
            <input
              type="date"
              name="bDate"
              value={formFields.bDate}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.bDateError}</p>
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              value={formFields.email}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.emailError}</p>
          </div>
          <div className="field">
            <label htmlFor="mobile">Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              value={formFields.mobile}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.mobileError}</p>
          </div>
          <div className="field">
            <label htmlFor="gender">Gender</label>
            <select
              name="gender"
              id="gender"
              value={formFields.gender}
              onChange={handleChange}
            >
              <option value="" disabled>Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <p>{formErrors.genderError}</p>
          </div>
          <div className="field">
            <label htmlFor="bgroup">Blood Group</label>
            <select
              name="bgroup"
              value={formFields.bgroup}
              id=""
              onChange={handleChange}
            >
              <option value="" disabled>Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="B+">B+</option>
              <option value="AB+">AB+</option>
              <option value="O+">O+</option>
              <option value="A-">A-</option>
              <option value="B-">B-</option>
              <option value="AB-">AB-</option>
              <option value="O-">O-</option>
            </select>
            <p>{formErrors.bgroupError}</p>
          </div>
          <div className="field">
            <label htmlFor="caste">Caste</label>
            <select
              name="caste"
              value={formFields.caste}
              id=""
              onChange={handleChange}
            >
              <option value="" disabled>Select Caste</option>
              <option value="OBC">OBC</option>
              <option value="SBC">SBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
              <option value="NT">NT</option>
              <option value="Open">Open</option>
            </select>
            <p>{formErrors.casteError}</p>
          </div>
          <div className="field">
            <label htmlFor="father">Father's Name</label>
            <input
              type="text"
              name="father"
              value={formFields.father}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.fatherError}</p>
          </div>
          <div className="field">
            <label htmlFor="mother">Mother's Name</label>
            <input
              type="text"
              name="mother"
              value={formFields.mother}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.motherError}</p>
          </div>
          <div className="field">
            <label htmlFor="income">Parent's Annual Income</label>
            <input
              type="number"
              name="income"
              value={formFields.income}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.incomeError}</p>
          </div>
          <div className="field">
            <label htmlFor="city">City</label>
            <input
              type="text"
              name="city"
              value={formFields.city}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.cityError}</p>
          </div>
          <div className="field">
            <label htmlFor="pin">PIN Code</label>
            <input
              type="number"
              name="pin"
              value={formFields.pin}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.pinError}</p>
          </div>
          <div className="field">
            <label htmlFor="state">State</label>
            <select
              name="state"
              value={formFields.state}
              id=""
              onChange={handleChange}
            >
              <option value="" disabled>Select State</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Gujrat">Gujrat</option>
              <option value="Haryana">Haryana</option>
              <option value="Andhra pradesh">Andhra pradesh</option>
              <option value="Tamilnadu">Tamilnadu</option>
              <option value="Telangana">Telangana</option>
              <option value="Kerala">Kerala</option>
              <option value="Punjab">Punjab</option>
            </select>
            <p>{formErrors.stateError}</p>
          </div>
          <div className="field">
            <label htmlFor="country">Country</label>
            <input
              type="text"
              name="country"
              value={formFields.country}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.countryError}</p>
          </div>
          <div className="field">
            <label htmlFor="sscMarks">10th (SSC) Percentage</label>
            <input
              type="number"
              name="sscMarks"
              value={formFields.sscMarks}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.sscMarksError}</p>
          </div>
          <div className="field">
            <label htmlFor="sscYear">10th (SSC) Passing Year</label>
            <input
              type="number"
              name="sscYear"
              value={formFields.sscYear}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.sscYearError}</p>
          </div>
          <div className="field">
            <label htmlFor="hscMarks">12th Percentage</label>
            <input
              type="number"
              name="hscMarks"
              value={formFields.hscMarks}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.hscMarksError}</p>
          </div>
          <div className="field">
            <label htmlFor="hscYear">12th Passing Year</label>
            <input
              type="number"
              name="hscYear"
              value={formFields.hscYear}
              id=""
              onChange={handleChange}
            />
            <p>{formErrors.hscYearError}</p>
          </div>
          <div className="field">
            <label htmlFor="medium">Medium of Schooling</label>
            <select
              name="medium"
              id=""
              value={formFields.medium}
              onChange={handleChange}
            >
              <option value="" disabled>Select Medium of Schooling</option>
              <option value="english">English</option>
              <option value="marathi">Marathi</option>
            </select>
            <p>{formErrors.mediumError}</p>
          </div>
          <div className="field">
            <label htmlFor="course">Current Course</label>
            <select
              name="course"
              id="course"
              value={formFields.course}
              onChange={handleChange}
            >
              <option value="">Select Course</option>
              <option value="btech">B.Tech</option>
              <option value="bsc">BSC</option>
              <option value="msc">MSC</option>
              <option value="mtech">M.Tech</option>
            </select>
            <p>{formErrors.courseError}</p>
          </div>
          <div className="field">
            <label htmlFor="branch">Course Branch</label>
            <select
              name="branch"
              id="branch"
              value={formFields.branch}
              onChange={handleChange}
            >
              <option value="">Select Branch</option>
              <option value="cse">CSE</option>
              <option value="mechanical">Mechanical</option>
              <option value="electrical">Electrical</option>
              <option value="civil">Civil</option>
            </select>
            <p>{formErrors.branchError}</p>
          </div>
          <div className="btncontainer">
            <button className="button">Register</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Register;
