// import React from "react"
// import { Form, FormGroup, Input, Label, Button } from "reactstrap"
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy"
// import { Check } from "react-feather"
// import { connect } from "react-redux"
// import { signupWithJWT } from "../../../../redux/actions/auth/registerActions"
// import { history } from "../../../../history"

// class RegisterJWT extends React.Component {
//   state = {
//     email: "",
//     password: "",
//     name: "",
//     confirmPass: ""
//   }

//   handleRegister = e => {
//     e.preventDefault()
//     this.props.signupWithJWT(
//       this.state.email,
//       this.state.password,
//       this.state.name
//     )
//   }

//   render() {
//     return (
//       <Form action="/" onSubmit={this.handleRegister}>
//         <FormGroup className="form-label-group">
//           <Input
//             type="text"
//             placeholder="Name"
//             required
//             value={this.state.name}
//             onChange={e => this.setState({ name: e.target.value })}
//           />
//           <Label>Name</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="email"
//             placeholder="Email"
//             required
//             value={this.state.email}
//             onChange={e => this.setState({ email: e.target.value })}
//           />
//           <Label>Email</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="password"
//             placeholder="Password"
//             required
//             value={this.state.password}
//             onChange={e => this.setState({ password: e.target.value })}
//           />
//           <Label>Password</Label>
//         </FormGroup>
//         <FormGroup className="form-label-group">
//           <Input
//             type="password"
//             placeholder="Confirm Password"
//             required
//             value={this.state.confirmPass}
//             onChange={e => this.setState({ confirmPass: e.target.value })}
//           />
//           <Label>Confirm Password</Label>
//         </FormGroup>
//         <FormGroup>
//           <Checkbox
//             color="primary"
//             icon={<Check className="vx-icon" size={16} />}
//             label=" I accept the terms & conditions."
//             defaultChecked={true}
//           />
//         </FormGroup>
//         <div className="d-flex justify-content-between">
//           <Button.Ripple
//             color="primary"
//             outline
//             onClick={() => {
//               history.push("/pages/login")
//             }}
//           >
//             Login
//           </Button.Ripple>
//           <Button.Ripple color="primary" type="submit">
//             Register
//           </Button.Ripple>
//         </div>
//       </Form>
//     )
//   }
// }
// const mapStateToProps = state => {
//   return {
//     values: state.auth.register
//   }
// }
// export default connect(mapStateToProps, { signupWithJWT })(RegisterJWT)



// import React, { useState } from "react";
// import { Form, FormGroup, Input, Label, Button } from "reactstrap";
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { Check } from "react-feather";
// import { useDispatch } from "react-redux";
// import swal from "sweetalert";
// import axiosConfig from "../../../../axiosConfig";
// import { signupWithJWT } from "../../../../redux/actions/auth/registerActions";
// import { useHistory } from "react-router-dom";

// const RegisterJWT = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     name: "",
//     confirmPass: "",
//   });

//   const dispatch = useDispatch();
//   const history = useHistory();

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevState) => ({ ...prevState, [name]: value }));
//   };

//   const handleRegister = (e) => {
//     e.preventDefault();

//     const { email, password, name, confirmPass } = formData;

//     if (password !== confirmPass) {
//       swal("Error!", "Passwords do not match", "error");
//       return;
//     }

//     axiosConfig
//       .post("/patient/patient-register", { email, password, name })
//       .then((response) => {
//         if (response.data?.status) {
//           swal("Success!", "Registration successful!", "success");
//           dispatch(signupWithJWT(email, password, name));
//           history.push("/pages/login");
//         } else {
//           swal("Error!", response.data?.message || "Registration failed", "error");
//         }
//       })
//       .catch((error) => {
//         console.error(error);
//         swal("Error!", "Something went wrong. Please try again.", "error");
//       });
//   };

//   return (
//     <Form onSubmit={handleRegister}>
//       <FormGroup className="form-label-group">
//         <Input
//           type="text"
//           name="name"
//           placeholder="Name"
//           required
//           value={formData.name}
//           onChange={handleInputChange}
//         />
//         <Label>Name</Label>
//       </FormGroup>
//       <FormGroup className="form-label-group">
//         <Input
//           type="email"
//           name="email"
//           placeholder="Email"
//           required
//           value={formData.email}
//           onChange={handleInputChange}
//         />
//         <Label>Email</Label>
//       </FormGroup>
//       <FormGroup className="form-label-group">
//         <Input
//           type="password"
//           name="password"
//           placeholder="Password"
//           required
//           value={formData.password}
//           onChange={handleInputChange}
//         />
//         <Label>Password</Label>
//       </FormGroup>
//       <FormGroup className="form-label-group">
//         <Input
//           type="password"
//           name="confirmPass"
//           placeholder="Confirm Password"
//           required
//           value={formData.confirmPass}
//           onChange={handleInputChange}
//         />
//         <Label>Confirm Password</Label>
//       </FormGroup>
//       <FormGroup>
//         <Checkbox
//           color="primary"
//           icon={<Check className="vx-icon" size={16} />}
//           label=" I accept the terms & conditions."
//           defaultChecked={true}
//         />
//       </FormGroup>
//       <div className="d-flex justify-content-between">
//         <Button.Ripple
//           color="primary"
//           outline
//           onClick={() => history.push("/pages/login")}
//         >
//           Login
//         </Button.Ripple>
//         <Button.Ripple color="primary" type="submit">
//           Register
//         </Button.Ripple>
//       </div>
//     </Form>
//   );
// };

// export default RegisterJWT;

import React, { useState } from "react";
import Swal from "sweetalert2";
import { Form, FormGroup, Input, Label, Button, Row, Col } from "reactstrap";
import axiosConfig from "../../../../axiosConfig";
import { useHistory, Link } from "react-router-dom";

const RegisterJWT = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    dob: "",
    city: "",
    walletBalance: 0,
    weight: "",
    gender: "Male",
    address: "",
    age: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData((prev) => ({ ...prev, image: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

   
    if (formData.password !== formData.confirmPassword) {
      Swal.fire("Error!", "Passwords do not match", "error");
      return;
    }

    try {
      setLoading(true);
      const data = new FormData();
      data.append("fullname", formData.fullname);
      data.append("email", formData.email);
      data.append("mobileNumber", formData.mobileNumber);
      data.append("password", formData.password);
      data.append("confirmPassword", formData.confirmPassword);
      data.append("dob", formData.dob);
      data.append("city", formData.city);
      data.append("walletBalance", formData.walletBalance);
      data.append("weight", formData.weight);
      data.append("gender", formData.gender);
      data.append("address", formData.address);
      data.append("age", formData.age);
      if (formData.image) {
        data.append("image", formData.image);
      }

      const response = await axiosConfig.post("/patient/patient-register", data);

      if (response.data?.status === true || response.data?.status === "success") {
        setLoading(false);

        // ================= OTP POPUP (SWEETALERT2) =================
        let timerInterval;
        const { value: otpEntered } = await Swal.fire({
          title: "OTP Verification",
          html: `
            <p>OTP has been sent to: <br/><b>${formData.email}</b></p>
            <p style="color:#e74c3c;">Time left: <span id="timer">30</span> sec</p>
          `,
          input: "text",
          inputPlaceholder: "Enter your OTP here",
          confirmButtonText: "Verify OTP",
          allowOutsideClick: false,
          didOpen: () => {
            const timerEl = Swal.getHtmlContainer().querySelector("#timer");
            let timeLeft = 30;
            timerInterval = setInterval(() => {
              timeLeft -= 1;
              if (timerEl) timerEl.textContent = timeLeft;
              if (timeLeft <= 0) {
                clearInterval(timerInterval);
                Swal.disableConfirmButton(); 
              }
            }, 1000);
          },
          willClose: () => clearInterval(timerInterval),
          inputValidator: (value) => {
            if (!value) return "Please enter the OTP to proceed!";
          },
        });


        if (otpEntered) {
          try {
            const verifyRes = await axiosConfig.post("/patient/verify", {
              email: formData.email,
              otp: otpEntered,
            });

            if (verifyRes.data?.status === true || verifyRes.data?.status === "success") {
              Swal.fire({
                icon: "success",
                title: "Registration Complete!",
                text: "Your account is verified. Redirecting to Login...",
                timer: 2000,
                showConfirmButton: false,
              });
              setTimeout(() => history.push("/pages/login"), 2000);
            } else {
              Swal.fire("Failed", verifyRes.data?.message || "Wrong OTP", "error");
            }
          } catch (err) {
            Swal.fire("Error", "Verification service down. Try again.", "error");
          }
        }
      } else {
        setLoading(false);
        Swal.fire("Error", response.data?.message || "Registration Failed", "error");
      }
    } catch (error) {
      setLoading(false);
      Swal.fire("Error", "Server error or Email already exists.", "error");
    }
  };

  return (
    <div className="">
      <Form onSubmit={handleRegister}>
        <Row>
          {/* Image & Fullname */}
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="file" name="image" onChange={handleInputChange} required />
              <Label>Profile Image</Label>
            </FormGroup>
          </Col>
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="text" name="fullname" placeholder="Full Name" value={formData.fullname} onChange={handleInputChange} required />
              <Label>Full Name</Label>
            </FormGroup>
          </Col>

          {/* Email & Mobile */}
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} required />
              <Label>Email</Label>
            </FormGroup>
          </Col>
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="text" name="mobileNumber" placeholder="Mobile" value={formData.mobileNumber} onChange={handleInputChange} required />
              <Label>Mobile Number</Label>
            </FormGroup>
          </Col>

          {/* DOB & Age */}
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="date" name="dob" value={formData.dob} onChange={handleInputChange} required />
              <Label>Date of Birth</Label>
            </FormGroup>
          </Col>
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleInputChange} required />
              <Label>Age</Label>
            </FormGroup>
          </Col>

          {/* City & Weight */}
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="text" name="city" placeholder="City" value={formData.city} onChange={handleInputChange} required />
              <Label>City</Label>
            </FormGroup>
          </Col>
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="text" name="weight" placeholder="Weight (kg)" value={formData.weight} onChange={handleInputChange} required />
              <Label>Weight</Label>
            </FormGroup>
          </Col>

          {/* Gender & Wallet (Hidden/Default) */}
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="select" name="gender" value={formData.gender} onChange={handleInputChange}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Input>
              <Label>Gender</Label>
            </FormGroup>
          </Col>

          {/* Password & Confirm */}
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleInputChange} required />
              <Label>Password</Label>
            </FormGroup>
          </Col>
          <Col md="6">
            <FormGroup className="form-label-group">
              <Input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleInputChange} required />
              <Label>Confirm Password</Label>
            </FormGroup>
          </Col>

          {/* Address */}
          <Col md="12">
            <FormGroup className="form-label-group">
              <Input type="textarea" name="address" placeholder="Complete Address" value={formData.address} onChange={handleInputChange} required />
              <Label>Address</Label>
            </FormGroup>
          </Col>
        </Row>

        <div className="d-flex justify-content-between ">
          <Link to="/pages/login" className="btn btn-outline-primary">Login</Link>
          <Button color="primary" type="submit" disabled={loading}>
            {loading ? "Please Wait..." : "Register"}
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default RegisterJWT;