// import React from "react";
// import { Link } from "react-router-dom";
// import { CardBody, FormGroup, Form, Input, Button, Label } from "reactstrap";
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { Mail, Lock, Check } from "react-feather";
// import { loginWithJWT } from "../../../../redux/actions/auth/loginActions";
// import { connect } from "react-redux";
// import axios from "axios";
// import { Route } from "react-router-dom";
// import swal from "sweetalert";
// import { Token } from "prismjs";
// import axiosConfig from "../../../../../src/axiosConfig";
// class LoginJWT extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       email: "",
//       password: "",
//       // token: "",
//     };
//   }
//   handlechange = (e) => {
//     e.preventDefault();
//     this.setState({ [e.target.name]: e.target.value });
//   };
//   // checkHandler = (e) => {
//   //   e.preventDefault();
//   //   if (e.target.value.trim() == "") {
//   //     this.setState({
//   //       // username: e.target.value.trim(),
//   //       // mobile: "",
//   //       email: "",
//   //     });
//   //     return;
//   //   }
//   //   if (isNaN(e.target.value.trim())) {
//   //     if (
//   //       /^([A-Za-z0-9_\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/.test(
//   //         e.target.value.trim()
//   //       ) === false
//   //     ) {
//   //       //invalid email
//   //       this.setState({
//   //         // username: e.target.value.trim(),
//   //         // mobile: "",
//   //         email: "",
//   //         // _id: "62dfe40467dfb9d7ac812fce",
//   //       });
//   //     } else {
//   //       // valid mail
//   //       this.setState({
//   //         // username: e.target.value.trim(),
//   //         // mobile: "",
//   //         email: e.target.value.trim(),
//   //         // _id: "62dfe40467dfb9d7ac812fce",
//   //       });
//   //     }
//   //   } else {
//   //     //valid mobile
//   //     this.setState({
//   //       // username: e.target.value.trim(),
//   //       // mobile: e.target.value.trim(),
//   //       email: "",
//   //       // _id: "62dfe40467dfb9d7ac812fce",
//   //     });
//   //   }
//   // };

//   handleLogin = (e) => {
//     e.preventDefault();
//     localStorage.setItem("ad-token", " response.data.token");
//     localStorage.setItem("userId", "response.data.data._id");
//     localStorage.setItem("astroId", "response.data.data._id");
//     window.location.replace("/#/");

//     axiosConfig
//       .post("/patient/patient-login", this.state)
//       .then((response) => {
//         console.log(response.data);

//         if (response.data.status === true) {
//           this.setState({ ad_token: response.data.token });
//           swal(response.data.msg);
//           localStorage.setItem("ad-token", response.data.token);
//           localStorage.setItem("userId", response.data.data._id);
//           localStorage.setItem("astroId", response.data.data._id);
//           window.location.replace("/#/");
//         } else if (response.data.status === 204) {
//           swal(response.data.msg);
//         }
//       })
//       .catch((error) => {
//         console.log(error.response);
//         swal(
//           "error!",
//           "Invalied! Please enter valied Email. or Password",
//           "error"
//         );
//       });
//   };
//   render() {
//     return (
//       <React.Fragment>
//         <CardBody className="pt-1">
//           <Form onSubmit={this.handleLogin}>
//             <FormGroup className="form-label-group position-relative has-icon-left">
//               <Input
//                 type="email"
//                 name="email"
//                 placeholder="E-mail "
//                 value={this.state.email}
//                 onChange={this.handlechange}
//                 required
//               />
//               <div className="form-control-position">
//                 <Mail size={15} />
//               </div>
//               <Label>Email </Label>
//             </FormGroup>
//             <FormGroup className="form-label-group position-relative has-icon-left">
//               <Input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={this.state.password}
//                 onChange={this.handlechange}
//                 required
//               />
//               <div className="form-control-position">
//                 <Lock size={15} />
//               </div>
//               <Label>Password</Label>
//             </FormGroup>
//             <FormGroup className="d-flex justify-content-between align-items-center">
//               <Checkbox
//                 color="primary"
//                 icon={<Check className="vx-icon" size={16} />}
//                 label="Remember me"
//                 defaultChecked={false}
//                 onChange={this.handleRemember}
//                 required
//               />
//               <div className="float-right">
//                 <Link to="/pages/forgot-password">Forgot Password?</Link>
//               </div>
//             </FormGroup>
//             <div className="d-flex justify-content-between">
//               <Route
//                 render={({ history }) => (
//                   <Button.Ripple color="primary" type="submit">
//                     Login
//                   </Button.Ripple>
//                 )}
//               />
//             </div>
//           </Form>
//         </CardBody>
//       </React.Fragment>
//     );
//   }
// }
// const mapStateToProps = (state) => {
//   return {
//     values: state.auth.login,
//   };
// };
// export default connect(mapStateToProps, { loginWithJWT })(LoginJWT);

// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   CardBody,
//   FormGroup,
//   Form,
//   Input,
//   Button,
//   Label,
//   Row,
//   Col,
// } from "reactstrap";
// import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { Mail, Lock, Check } from "react-feather";
// import { loginWithJWT } from "../../../../redux/actions/auth/loginActions";
// import { connect } from "react-redux";
// import axios from "axios";
// import { Route } from "react-router-dom";
// import swal from "sweetalert";
// import { Token } from "prismjs";
// import Swal from "sweetalert2";
// import logo from '../../../../assets/img/logo/jeet.png.jpeg'
// import axiosConfig from "../../../../axiosConfig";
// import { NavLink } from "react-router-dom/cjs/react-router-dom.min";
// class LoginJWT extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       email: "",
//       password: "",
//     };
//   }
//   handleChange = (e) => {
//     this.setState({
//       [e.target.name]: e.target.value,
//     });
//   };
//   handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axiosConfig.post("/patient/patient-login", {
//         email: this.state.email,
//         password: this.state.password,
//       });
//       // console.log(response.data.user.token);
//       console.log(response.data);
//       localStorage.setItem("ad-token", response.data.user.token);
//       localStorage.setItem("userData", JSON.stringify(response.data.user));
//       Swal.fire({
//         icon: "success",
//         title: "Success!",
//         text: "Log In successfully.",
//         confirmButtonColor: "#3085d6",
//         confirmButtonText: "OK",
//       }).then(() => {
//         window.location.replace("/");
//       });
//     } catch (error) {
//       Swal.fire({
//         icon: "error",
//         title: "Oops...",
//         text: "Something went wrong! Please try again later.",
//       });
//     }
//   };

//   render() {
//     return (
//       <React.Fragment>
//         <CardBody className="pt-1">
//         <div className="logo-container mb-2">
//           <img
//             src={logo}
//             alt="Logo"
//             style={{ width: "150px", height: "100px",paddingLeft:"70px" }}
//           />
//         </div>
//           <Form onSubmit={this.handleSubmit}>
//             <FormGroup className="form-label-group position-relative has-icon-left">
//               <Input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 value={this.state.email}
//                 onChange={this.handleChange}
//                 required
//               />
//               <div className="form-control-position">
//                 <Mail size={15} />
//               </div>
//               <Label>Email </Label>
//             </FormGroup>
//             <FormGroup className="form-label-group position-relative has-icon-left">
//               <Input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 value={this.state.password}
//                 onChange={this.handleChange}
//                 required
//               />
//               <div className="form-control-position">
//                 <Lock size={15} />
//               </div>
//               <Label>Password</Label>
//             </FormGroup>
//             <FormGroup className="d-flex justify-content-between align-items-center">
//               <Checkbox
//                 color="primary"
//                 icon={<Check className="vx-icon" size={16} />}
//                 label="Remember me"
//                 defaultChecked={false}
//                 onChange={this.handleRemember}
//                 required
//               />
//               <div className="float-right">
//                 <Link to="/pages/forgot-password">Forgot Password?</Link>
//               </div>
//             </FormGroup>

//             <Row>
//               <Col lg="5" xl="5" md="5" xs="12">
//                 <Route
//                   render={({ history }) => (
//                     <Button.Ripple
//                       color="primary"
//                       type="submit"
//                       style={{ width: "8.5rem" }}
//                     >
//                       Login
//                     </Button.Ripple>
//                   )}
//                 />
//               </Col>
//               <Col lg="7" xl="7" md="7" xs="12">
//                 <div className="mt-2">
//                   <Link to={"/pages/register"}>New User Register Here..</Link>
//                 </div>
//               </Col>
//             </Row>
//           </Form>
//         </CardBody>
//       </React.Fragment>
//     );
//   }
// }
// const mapStateToProps = (state) => {
//   return {
//     values: state.auth.login,
//   };
// };
// export default connect(mapStateToProps, { loginWithJWT })(LoginJWT);

import React from "react";
import { Link } from "react-router-dom";
import {
  CardBody,
  FormGroup,
  Form,
  Input,
  Button,
  Label,
  Row,
  Col,
} from "reactstrap";
import { Mail, Lock, Check } from "react-feather";
import Swal from "sweetalert2";
import axiosConfig from "../../../../axiosConfig";
import logo from "../../../../assets/img/logo/jeet.png.jpeg";
import Checkbox from "../../../../components/@vuexy/checkbox/CheckboxesVuexy";

class LoginJWT extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isForgotPass: false,
      step: 1,
      email: "",
      password: "",
      otp: "",
      userId: "",
      confirmPassword: "",
      timer: 60,
      loading: false,
    };
    this.timerInterval = null;
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  startTimer = () => {
    if (this.timerInterval) clearInterval(this.timerInterval);
    this.setState({ timer: 60 });
    this.timerInterval = setInterval(() => {
      if (this.state.timer <= 0) {
        clearInterval(this.timerInterval);
      } else {
        this.setState({ timer: this.state.timer - 1 });
      }
    }, 1000);
  };

  handleLogin = async (e) => {
    e.preventDefault();
    this.setState({ loading: true });
    console.log("res.data patient Login response", {
      email: this.state.email,
      password: this.state.password,
    });
    try {
      const res = await axiosConfig.post("/patient/patient-login", {
        email: this.state.email,
        password: this.state.password,
      });
      console.log("res.data patient Login response", res.data);

      if (res.data?.user?.token) {
        localStorage.setItem("ad-token", res.data.user.token);
        localStorage.setItem("userData", JSON.stringify(res.data.user));
        Swal.fire({
          icon: "success",
          title: "Success",
          timer: 1500,
          showConfirmButton: false,
        });
        window.location.replace("/#/");
      }
    } catch (error) {
      this.setState({ loading: false });
      Swal.fire("Error", "Login failed", "error");
    }
  };

  handleSendOtp = async (e) => {
    e.preventDefault();
    this.setState({ loading: true });
    try {
      const res = await axiosConfig.post("/patient/reset-password", {
        email: this.state.email.trim(),
      });
      if (res.data.status) {
        const id = res.data.doctor?._id;
        this.setState({ step: 2, userId: id, loading: false });
        this.startTimer();
        Swal.fire("Success", "OTP sent to your email", "success");
      }
    } catch (err) {
      this.setState({ loading: false });
      Swal.fire("Error", "Email not registered", "error");
    }
  };

  handleVerifyOtp = async (e) => {
    e.preventDefault();
    this.setState({ loading: true });
    try {
      const res = await axiosConfig.post("/patient/reset-password-verify", {
        email: this.state.email.trim(),
        otp: Number(this.state.otp),
      });
      if (res.data.status) {
        this.setState({ step: 3, loading: false });
        clearInterval(this.timerInterval);
        Swal.fire("Verified", "OTP Matched!", "success");
      }
    } catch (err) {
      this.setState({ loading: false });
      Swal.fire("Error", "Invalid OTP", "error");
    }
  };

  handleResetPassword = async (e) => {
    e.preventDefault();
    const { password, confirmPassword, userId } = this.state;

    if (password !== confirmPassword) {
      Swal.fire("Error", "Passwords do not match", "error");
      return;
    }

    this.setState({ loading: true });
    try {
      const res = await axiosConfig.put(`/patient/update-password/${userId}`, {
        password: password,
        confirmPassword: confirmPassword,
      });

      if (res.data.status) {
        this.handleFinalSuccess();
      }
    } catch (err) {
      console.log("PUT failed, trying POST fallback...", err.response);
      // Fallback: अगर PUT से 404 आए तो POST ट्राई करें
      this.handleResetPasswordFallback();
    }
  };

  handleResetPasswordFallback = async () => {
    const { password, confirmPassword, userId } = this.state;
    try {
      const res = await axiosConfig.post(`/patient/update-password/${userId}`, {
        password: password,
        confirmPassword: confirmPassword,
      });
      if (res.data.status) {
        this.handleFinalSuccess();
      }
    } catch (err) {
      this.setState({ loading: false });
      Swal.fire(
        "Error",
        "Failed to update password. Route not found.",
        "error",
      );
    }
  };

  handleFinalSuccess = () => {
    this.setState({ loading: false });
    Swal.fire({
      icon: "success",
      title: "Password Updated!",
      text: "Redirecting to Dashboard...",
      timer: 2000,
      showConfirmButton: false,
    }).then(() => {
      window.location.replace("/"); // सीधा डैशबोर्ड पर
    });
  };

  render() {
    const {
      isForgotPass,
      step,
      email,
      password,
      otp,
      confirmPassword,
      timer,
      loading,
    } = this.state;

    return (
      <React.Fragment>
        <CardBody className="pt-1">
          <div className="logo-container mb-2 text-center">
            <img src={logo} alt="Logo" style={{ width: "150px" }} />
          </div>

          <h3 className="text-center mb-2">
            {!isForgotPass
              ? "Patient Login"
              : `Reset Password (Step ${step}/3)`}
          </h3>

          {!isForgotPass ? (
            <Form onSubmit={this.handleLogin}>
              <FormGroup className="form-label-group position-relative has-icon-left">
                <Input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={email}
                  onChange={this.handleChange}
                  required
                />
                <div className="form-control-position">
                  <Mail size={15} />
                </div>
                <Label>Email</Label>
              </FormGroup>
              <FormGroup className="form-label-group position-relative has-icon-left">
                <Input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={password}
                  onChange={this.handleChange}
                  required
                />
                <div className="form-control-position">
                  <Lock size={15} />
                </div>
                <Label>Password</Label>
              </FormGroup>
              <div className="d-flex justify-content-between mb-1">
                <Checkbox color="primary" label="Remember me" />
                <span
                  className="text-primary"
                  style={{ cursor: "pointer" }}
                  onClick={() => this.setState({ isForgotPass: true, step: 1 })}
                >
                  Forgot Password?
                </span>
              </div>
              <Row>
                <Col md="6">
                  <Button
                    color="primary"
                    type="submit"
                    block
                    disabled={loading}
                  >
                    Login
                  </Button>
                </Col>
                <Col md="6">
                  <Link
                    to="/pages/register"
                    className="btn btn-outline-primary btn-block"
                  >
                    Register
                  </Link>
                </Col>
              </Row>
            </Form>
          ) : (
            <div>
              {step === 1 && (
                <Form onSubmit={this.handleSendOtp}>
                  <FormGroup className="form-label-group">
                    <Input
                      type="email"
                      name="email"
                      value={email}
                      onChange={this.handleChange}
                      required
                    />
                    <Label>Email</Label>
                  </FormGroup>
                  <Button color="primary" block disabled={loading}>
                    Get OTP
                  </Button>
                </Form>
              )}
              {step === 2 && (
                <Form onSubmit={this.handleVerifyOtp}>
                  <FormGroup className="form-label-group">
                    <Input
                      type="number"
                      name="otp"
                      value={otp}
                      onChange={this.handleChange}
                      required
                    />
                    <Label>OTP</Label>
                  </FormGroup>
                  <p className="text-center text-danger">Time left: {timer}s</p>
                  <Button color="primary" block disabled={loading}>
                    Verify OTP
                  </Button>
                </Form>
              )}
              {step === 3 && (
                <Form onSubmit={this.handleResetPassword}>
                  <FormGroup className="form-label-group">
                    <Input
                      type="password"
                      name="password"
                      value={password}
                      onChange={this.handleChange}
                      required
                    />
                    <Label>New Password</Label>
                  </FormGroup>
                  <FormGroup className="form-label-group">
                    <Input
                      type="password"
                      name="confirmPassword"
                      value={confirmPassword}
                      onChange={this.handleChange}
                      required
                    />
                    <Label>Confirm Password</Label>
                  </FormGroup>
                  <Button color="success" block disabled={loading}>
                    Update & Go to Dashboard
                  </Button>
                </Form>
              )}
              <div className="text-center mt-2">
                <span
                  className="text-primary"
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    this.setState({ isForgotPass: false, step: 1 })
                  }
                >
                  Back to Login
                </span>
              </div>
            </div>
          )}
        </CardBody>
      </React.Fragment>
    );
  }
}

export default LoginJWT;
