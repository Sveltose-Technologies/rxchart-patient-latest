// // import React from "react";
// // import {
// //   Row,
// //   Col,
// //   Button,
// //   Form,
// //   Label,
// //   Input,
// //   Card,
// //   CardTitle,
// // } from "reactstrap";
// // import "../../../assets/scss/pages/users-profile.scss";
// // import CheckBoxesVuexy from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
// // import { Check } from "react-feather";
// // import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
// // import axios from "axios";
// // import swal from "sweetalert";
// // import axiosConfig from "../../../axiosConfig";
// // // import { Route } from "react-router-dom";

// // class Profile extends React.Component {
// //   constructor(props) {
// //     super(props);
// //     this.state = {
// //       name: "",
// //       email: "",
// //       mobile: "",
// //       cnfmPassword: "",
// //       password: "",
// //       adminimg: "",
// //       selectedName: "",
// //       selectedFile: null,
// //       data: {},
// //     };
// //   }

// //   //Image Submit Handler
// //   onChangeHandler = (event) => {
// //     this.setState({ selectedFile: event.target.files[0] });
// //     this.setState({ selectedName: event.target.files[0].name });
// //     console.log(event.target.files[0]);
// //   };

// //   componentDidMount() {
// //     // let { id } = this.props.match.params;
// //     axiosConfig
// //       .get(`/admin/viewoneadmin/64535cc3c84d5b23e0102d4f`)
// //       .then((response) => {
// //         //console.log(response.data);
// //         console.log(response);
// //         this.setState({
// //           data: response.data.data,
// //           name: response.data.data.name,
// //           email: response.data.data.email,
// //           mobile: response.data.data.mobile,
// //           password: response.data.data.password,
// //           cnfmPassword: response.data.data.cnfmPassword,
// //         });
// //       })
// //       .catch((error) => {
// //         console.log(error.response);
// //       });
// //   }

// //   changeHandler = (e) => {
// //     this.setState({ [e.target.name]: e.target.value });
// //   };

// //   submitHandler = (e) => {
// //     e.preventDefault();
// //     console.log(this.state.data);
// //     const data = new FormData();
// //     data.append("name", this.state.name);
// //     data.append("email", this.state.email);
// //     data.append("mobile", this.state.mobile);
// //     data.append("password", this.state.password);
// //     data.append("cnfmPassword", this.state.cnfmPassword);
// //     if (this.state.selectedFile !== null) {
// //       data.append("adminimg", this.state.selectedFile, this.state.selectedName);
// //     }

// //     for (var value of data.values()) {
// //       console.log(value);
// //     }

// //     for (var key of data.keys()) {
// //       console.log(key);
// //     }
// //     // let { id } = this.props.match.params;
// //     axiosConfig
// //       .post(`/admin/editprofile/64535cc3c84d5b23e0102d4f`, data, {
// //         headers: {
// //           "ad-token": localStorage.getItem("ad-token"),
// //         },
// //       })
// //       .then((response) => {
// //         console.log(response.data.message);
// //         swal("Success!", "Submitted SuccessFull!", "success");
// //         window.location.reload("/#/pages/profile");
// //       })

// //       .catch((error) => {
// //         swal("Error!", "You clicked the button!", "error");
// //         console.log(error.response);
// //       });
// //   };
// //   render() {
// //     return (
// //       <React.Fragment>
// //         <Breadcrumbs
// //           breadCrumbTitle="Profile"
// //           breadCrumbParent="Pages"
// //           breadCrumbActive="Profile"
// //         />
// //         <div id="user-profile">
// //           <Row className="m-0 justify-content-center">
// //             <Col lg="4" md="4" xl="4" sm="12">
// //               <Card className="bg-authentication rounded-0 mb-0 w-100">
// //                 <div className="profile-img text-center st-1">
// //                   <img
// //                     src={this.state.data.adminimg}
// //                     alt="adminimg"
// //                     className="img-fluid img-border rounded-circle box-shadow-1"
// //                     width="150"
// //                   />
// //                   <ul className="lst-1">
// //                     <li className="lst-2">
// //                       Name:{" "}
// //                       <span className="lst-3">{this.state.data.name}</span>
// //                     </li>
// //                     <li className="lst-2">
// //                       Mobile:{" "}
// //                       <span className="lst-3">{this.state.data.mobile}</span>
// //                     </li>
// //                     <li className="lst-2">
// //                       Email:{" "}
// //                       <span className="lst-3">{this.state.data.email}</span>
// //                     </li>
// //                   </ul>
// //                 </div>
// //               </Card>
// //             </Col>
// //             <Col
// //               sm="12"
// //               xl="8"
// //               lg="8"
// //               md="8"
// //               className="d-flex justify-content-center"
// //             >
// //               <Card className="bg-authentication rounded-0 mb-0 w-100">
// //                 <Form className="m-1" onSubmit={this.submitHandler}>
// //                   <div className="st-2">
// //                     <CardTitle>
// //                       <h4 className="mb-3">Edit Profile</h4>
// //                       <Col></Col>
// //                     </CardTitle>
// //                     <Row className="m-0">
// //                       <Col sm="12" className="p-0">
// //                         <Form action="/">
// //                           <Label>Name</Label>
// //                           <Input
// //                             type="text"
// //                             name="name"
// //                             placeholder="Name"
// //                             value={this.state.name}
// //                             onChange={this.changeHandler}
// //                           />
// //                           <Label>Email</Label>
// //                           <Input
// //                             type="email"
// //                             name="email"
// //                             placeholder="email"
// //                             value={this.state.email}
// //                             onChange={this.changeHandler}
// //                           />
// //                           <Label>Mobile No.</Label>
// //                           <Input
// //                             type="number"
// //                             name="mobile"
// //                             placeholder="Mobile No."
// //                             value={this.state.mobile}
// //                             onChange={this.changeHandler}
// //                           />
// //                           <Label>Password</Label>
// //                           <Input
// //                             type="password"
// //                             name="password"
// //                             placeholder="Password"
// //                             value={this.state.password}
// //                             onChange={this.changeHandler}
// //                           />
// //                           <Label>Confirm Password</Label>
// //                           <Input
// //                             type="password"
// //                             name="cnfmPassword"
// //                             placeholder="Reset password"
// //                             value={this.state.cnfmPassword}
// //                             onChange={this.changeHandler}
// //                           />
// //                           <Label>User Image</Label>
// //                           <Input
// //                             className="form-control"
// //                             type="file"
// //                             name="adminimg"
// //                             onChange={this.onChangeHandler}
// //                           />
// //                           <CheckBoxesVuexy
// //                             color="primary"
// //                             icon={<Check className="vx-icon" size={16} />}
// //                             label=" I accept the terms & conditions."
// //                             defaultChecked={true}
// //                           />
// //                           <div className="d-flex justify-content-between">
// //                             <Button.Ripple color="primary" type="submit">
// //                               Submit
// //                             </Button.Ripple>
// //                           </div>
// //                         </Form>
// //                       </Col>
// //                     </Row>
// //                   </div>
// //                 </Form>
// //               </Card>
// //             </Col>
// //           </Row>
// //         </div>
// //       </React.Fragment>
// //     );
// //   }
// // }
// // export default Profile;

// // import React, { useState, useEffect } from "react";
// // import {
// //   Row,
// //   Col,
// //   Button,
// //   Form,
// //   Label,
// //   Input,
// //   Card,
// //   CardTitle,
// // } from "reactstrap";
// // import "../../../assets/scss/pages/users-profile.scss";
// // import CheckBoxesVuexy from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
// // import { Check } from "react-feather";
// // import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
// // import axiosConfig from "../../../axiosConfig";
// // import swal from "sweetalert";

// // const Profile = () => {
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [mobile, setMobile] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [cnfmPassword, setCnfmPassword] = useState("");
// //   const [selectedFile, setSelectedFile] = useState(null);
// //   const [selectedName, setSelectedName] = useState("");
// //   const [data, setData] = useState({});

// //   // Image submit handler
// //   const onChangeHandler = (event) => {
// //     setSelectedFile(event.target.files[0]);
// //     setSelectedName(event.target.files[0].name);
// //     console.log("fdsgdgdgsgs",event.target.files[0]);
// //   };

// //   const patient = (localStorage.getItem("userId"));

// //   useEffect(() => {
// //     // Fetch profile data
// //     axiosConfig
// //       .get(`/patient/patient-by-id/${patient}`)
// //       .then((response) => {
// //         setData(response.data.Patient);
// //         setName(response.data.fullname);
// //         setEmail(response.data.email);
// //         setMobile(response.data.mobileNumber);
// //         setPassword(response.data.password);
// //         setCnfmPassword(response.data.cnfmPassword);
// //       })
// //       .catch((error) => {
// //         console.log(error.response);
// //       });
// //   }, []);

// //   const changeHandler = (e) => {
// //     const { name, value } = e.target;
// //     switch (name) {
// //       case "name":
// //         setName(value);
// //         break;
// //       case "email":
// //         setEmail(value);
// //         break;
// //       case "mobile":
// //         setMobile(value);
// //         break;
// //       case "password":
// //         setPassword(value);
// //         break;
// //       case "cnfmPassword":
// //         setCnfmPassword(value);
// //         break;
// //       default:
// //         break;
// //     }
// //   };

// //   const submitHandler = (e) => {
// //     e.preventDefault();
// //     const formData = new FormData();
// //     formData.append("name", name);
// //     formData.append("email", email);
// //     formData.append("mobile", mobile);
// //     formData.append("password", password);
// //     formData.append("cnfmPassword", cnfmPassword);
// //     if (selectedFile !== null) {
// //       formData.append("adminimg", selectedFile, selectedName);
// //     }

// //     // Log all data being submitted
// //     for (var value of formData.values()) {
// //       console.log(value);
// //     }

// //     // Post the data to the server
// //     axiosConfig
// //       .put(`/patient/edit-profile-patient/${patient}`, formData, {
// //         // headers: {
// //         //   "ad-token": localStorage.getItem("ad-token"),
// //         // },
// //       })
// //       .then((response) => {
// //         swal("Success!", "Submitted Successfully!", "success");
// //         window.location.reload("/#/pages/profile");
// //       })
// //       .catch((error) => {
// //         swal("Error!", "Something went wrong!", "error");
// //         console.log(error.response);
// //       });
// //   };

// //   return (
// //     <React.Fragment>
// //       <Breadcrumbs
// //         breadCrumbTitle="Profile"
// //         breadCrumbParent="Pages"
// //         breadCrumbActive="Profile"
// //       />
// //       <div id="user-profile">
// //         <Row className="m-0 justify-content-center">
// //           <Col lg="4" md="4" xl="4" sm="12">
// //             <Card className="bg-authentication rounded-0 mb-0 w-100">
// //               <div className="profile-img text-center st-1">
// //                 <img
// //                   src={data.adminimg}
// //                   alt="adminimg"
// //                   className="img-fluid img-border rounded-circle box-shadow-1"
// //                   width="150"
// //                 />
// //                 <ul className="lst-1">
// //                   <li className="lst-2">
// //                     Name:{" "}
// //                     <span className="lst-3">{data.fullname}</span>
// //                   </li>
// //                   <li className="lst-2">
// //                     Mobile:{" "}
// //                     <span className="lst-3">{data.mobileNumber}</span>
// //                   </li>
// //                   <li className="lst-2">
// //                     Email:{" "}
// //                     <span className="lst-3">{data.email}</span>
// //                   </li>
// //                 </ul>
// //               </div>
// //             </Card>
// //           </Col>
// //           <Col sm="12" xl="8" lg="8" md="8" className="d-flex justify-content-center">
// //             <Card className="bg-authentication rounded-0 mb-0 w-100">
// //               <Form className="m-1" onSubmit={submitHandler}>
// //                 <div className="st-2">
// //                   <CardTitle>
// //                     <h4 className="mb-3">Edit Profile</h4>
// //                     <Col></Col>
// //                   </CardTitle>
// //                   <Row className="m-0">
// //                     <Col sm="12" className="p-0">
// //                       <>
// //                         <Label>Name</Label>
// //                         <Input
// //                           type="text"
// //                           name="name"
// //                           placeholder="Name"
// //                           value={name}
// //                           onChange={changeHandler}
// //                         />
// //                         <Label>Email</Label>
// //                         <Input
// //                           type="email"
// //                           name="email"
// //                           placeholder="Email"
// //                           value={email}
// //                           onChange={changeHandler}
// //                         />
// //                         <Label>Mobile No.</Label>
// //                         <Input
// //                           type="number"
// //                           name="mobile"
// //                           placeholder="Mobile No."
// //                           value={mobile}
// //                           onChange={changeHandler}
// //                         />
// //                         <Label>Password</Label>
// //                         <Input
// //                           type="password"
// //                           name="password"
// //                           placeholder="Password"
// //                           value={password}
// //                           onChange={changeHandler}
// //                         />
// //                         <Label>Confirm Password</Label>
// //                         <Input
// //                           type="password"
// //                           name="cnfmPassword"
// //                           placeholder="Confirm Password"
// //                           value={cnfmPassword}
// //                           onChange={changeHandler}
// //                         />
// //                         <Label>User Image</Label>
// //                         <Input
// //                           className="form-control"
// //                           type="file"
// //                           name="adminimg"
// //                           onChange={onChangeHandler}
// //                         />
// //                         <CheckBoxesVuexy
// //                           color="primary"
// //                           icon={<Check className="vx-icon" size={16} />}
// //                           label=" I accept the terms & conditions."
// //                           defaultChecked={true}
// //                         />
// //                         <div className="d-flex justify-content-between">
// //                           <Button.Ripple color="primary" type="submit">
// //                             Submit
// //                           </Button.Ripple>
// //                         </div>
// //                       </>
// //                     </Col>
// //                   </Row>
// //                 </div>
// //               </Form>
// //             </Card>
// //           </Col>
// //         </Row>
// //       </div>
// //     </React.Fragment>
// //   );
// // };

// // export default Profile;

// import React, { useState, useEffect } from "react";
// import {
//   Row,
//   Col,
//   Button,
//   Form,
//   Label,
//   Input,
//   Card,
//   CardTitle,
// } from "reactstrap";
// import "../../../assets/scss/pages/users-profile.scss";
// import CheckBoxesVuexy from "../../../components/@vuexy/checkbox/CheckboxesVuexy";
// import { Check } from "react-feather";
// import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
// import axiosConfig from "../../../axiosConfig";
// import swal from "sweetalert";

// const Profile = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [password, setPassword] = useState("");
//   const [cnfmPassword, setCnfmPassword] = useState("");
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [selectedName, setSelectedName] = useState("");
//   const [data, setData] = useState({});

//   // Image submit handler
//   const onChangeHandler = (event) => {
//     setSelectedFile(event.target.files[0]);
//     setSelectedName(event.target.files[0].name);
//   };

//   const patient = JSON.parse(localStorage.getItem("userData"));

//   useEffect(() => {
//     // Fetch profile data
//     axiosConfig
//       .get(`/patient/patient-by-id/${patient._id}`)
//       .then((response) => {
//         setData(response.data.Patient);
//         setName(response.data.fullname);
//         setEmail(response.data.email);
//         setMobile(response.data.mobileNumber);
//         setPassword(response.data.password);
//         setCnfmPassword(response.data.cnfmPassword);
//       })
//       .catch((error) => {
//         console.log(error.response);
//       });
//   }, []);

//   const changeHandler = (e) => {
//     const { name, value } = e.target;
//     // Update the corresponding state dynamically
//     if (name === "name") setName(value);
//     if (name === "email") setEmail(value);
//     if (name === "mobile") setMobile(value);
//     if (name === "password") setPassword(value);
//     if (name === "cnfmPassword") setCnfmPassword(value);
//   };

//   const submitHandler = (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("email", email);
//     formData.append("mobile", mobile);
//     formData.append("password", password);
//     formData.append("cnfmPassword", cnfmPassword);
//     if (selectedFile !== null) {
//       formData.append("image", selectedFile, selectedName);
//     }

//     // Post the data to the server
//     axiosConfig
//       .put(`/patient/edit-profile-patient/${patient._id}`, formData)
//       .then((response) => {
//         swal("Success!", "Submitted Successfully!", "success");
//         window.location.reload("/#/pages/profile");
//       })
//       .catch((error) => {
//         swal("Error!", "Something went wrong!", "error");
//         console.log(error.response);
//       });
//   };

//   return (
//     <React.Fragment>
//       <Breadcrumbs
//         breadCrumbTitle="Profile"
//         breadCrumbParent="Pages"
//         breadCrumbActive="Profile"
//       />
//       <div id="user-profile">
//         <Row className="m-0 justify-content-center">
//           <Col lg="4" md="4" xl="4" sm="12">
//             <Card className="bg-authentication rounded-0 mb-0 w-100">
//               <div className="profile-img text-center st-1">
//                 <img
//                   src={data.adminimg || "/path/to/default-image.jpg"} // Ensure fallback image if not available
//                   alt="adminimg"
//                   className="img-fluid img-border rounded-circle box-shadow-1"
//                   width="150"
//                 />
//                 <ul className="lst-1">
//                   <li className="lst-2">
//                     Name: <span className="lst-3">{data.fullname}</span>
//                   </li>
//                   <li className="lst-2">
//                     Mobile: <span className="lst-3">{data.mobileNumber}</span>
//                   </li>
//                   <li className="lst-2">
//                     Email: <span className="lst-3">{data.email}</span>
//                   </li>
//                 </ul>
//               </div>
//             </Card>
//           </Col>
//           <Col sm="12" xl="8" lg="8" md="8" className="d-flex justify-content-center">
//             <Card className="bg-authentication rounded-0 mb-0 w-100">
//               <Form className="m-1" onSubmit={submitHandler}>
//                 <div className="st-2">
//                   <CardTitle>
//                     <h4 className="mb-3">Edit Profileee</h4>
//                   </CardTitle>
//                   <Row className="m-0">
//                     <Col sm="12" className="p-0">
//                       <Label>Name</Label>
//                       <Input
//                         type="text"
//                         name="name"
//                         placeholder="Name"
//                         value={name || ""}
//                         onChange={changeHandler}
//                       />
//                       <Label>Email</Label>
//                       <Input
//                         type="email"
//                         name="email"
//                         placeholder="Email"
//                         value={email || ""}
//                         onChange={changeHandler}
//                       />
//                       <Label>Mobile No.</Label>
//                       <Input
//                         type="number"
//                         name="mobile"
//                         placeholder="Mobile No."
//                         value={mobile || ""}
//                         onChange={changeHandler}
//                       />
//                       <Label>Password</Label>
//                       <Input
//                         type="password"
//                         name="password"
//                         placeholder="Password"
//                         value={password}
//                         onChange={changeHandler}
//                       />
//                       <Label>Confirm Password</Label>
//                       <Input
//                         type="password"
//                         name="cnfmPassword"
//                         placeholder="Confirm Password"
//                         value={cnfmPassword || ""}
//                         onChange={changeHandler}
//                       />
//                       <Label>User Image</Label>
//                       <Input
//                         className="form-control"
//                         type="file"
//                         name="adminimg"
//                         onChange={onChangeHandler}
//                       />
//                       <CheckBoxesVuexy
//                         color="primary"
//                         icon={<Check className="vx-icon" size={16} />}
//                         label=" I accept the terms & conditions."
//                         defaultChecked={true}
//                       />
//                       <div className="d-flex justify-content-between">
//                         <Button.Ripple color="primary" type="submit">
//                           Submit
//                         </Button.Ripple>
//                       </div>
//                     </Col>
//                   </Row>
//                 </div>
//               </Form>
//             </Card>
//           </Col>
//         </Row>
//       </div>
//     </React.Fragment>
//   );
// };

// export default Profile;

import React, { useState, useEffect } from "react";
import {
  Row,
  Col,
  Button,
  Form,
  Label,
  Input,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Badge,
  FormGroup,
} from "reactstrap";
import {
  User,
  Mail,
  Phone,
  CheckCircle,
  Lock,
  Camera,
  Settings,
} from "react-feather";
import Breadcrumbs from "../../../components/@vuexy/breadCrumbs/BreadCrumb";
import axiosConfig from "../../../axiosConfig";
import swal from "sweetalert";
import "../../../assets/scss/pages/users-profile.scss";

const Profile = () => {
  // profileData: Left side card ke liye (Sirf Saved data)
  const [profileData, setProfileData] = useState({});

  // formData: Form inputs ke liye
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    cnfmPassword: "",
    selectedFile: null,
  });

  const baseURL = axiosConfig.defaults.baseURL;
  const patient = JSON.parse(localStorage.getItem("userData"));

  // ================= FETCH PROFILE DATA =================
  const fetchUserData = () => {
    if (patient?._id) {
      axiosConfig
        .get(`/patient/patient-by-id/${patient._id}`)
        .then((response) => {
          const data = response.data.Patient;
          if (data) {
            setProfileData(data); // Left side fix karne ke liye
            setFormData({
              name: data.fullname || "",
              email: data.email || "",
              mobile: data.mobileNumber || "",
              password: "",
              cnfmPassword: "",
              selectedFile: null,
            });
          }
        })
        .catch((error) => console.log("Fetch Error", error));
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // ================= HANDLERS =================
  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onChangeHandler = (event) => {
    setFormData({ ...formData, selectedFile: event.target.files[0] });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.cnfmPassword) {
      swal("Error!", "Passwords do not match!", "error");
      return;
    }

    const data = new FormData();
    data.append("fullname", formData.name);
    data.append("email", formData.email);
    data.append("mobileNumber", formData.mobile);
    if (formData.password) data.append("password", formData.password);
    if (formData.selectedFile) {
      data.append("image", formData.selectedFile);
    }

    axiosConfig
      .put(`/patient/edit-profile-patient/${patient._id}`, data)
      .then(() => {
        swal("Success!", "Profile Updated Successfully!", "success");
        fetchUserData(); // Left side update karein
      })
      .catch((error) => {
        swal("Error!", "Something went wrong!", "error");
      });
  };

  // Image URL logic
  const getImageUrl = (img) => {
    if (!img) return "https://via.placeholder.com/150";
    const cleanBase = baseURL.endsWith("/") ? baseURL : `${baseURL}/`;
    return img.startsWith("http") ? img : `${cleanBase}Images/${img}`;
  };

  return (
    <React.Fragment>
      <Breadcrumbs
        breadCrumbTitle="Account Settings"
        breadCrumbParent="Patient"
        breadCrumbActive="Profile"
      />

      <div id="user-profile" className="p-1">
        <Row>
          {/* ===== LEFT SIDE: PROFILE CARD (Doctor Style) ===== */}
          <Col lg="4" md="5">
            <Card className="border-0 shadow-sm text-center">
              <CardBody>
                <div className="mt-1 mb-2">
                  <img
                    src={getImageUrl(profileData.image)}
                    alt="patient"
                    className="rounded-circle shadow"
                    style={{
                      width: "150px",
                      height: "150px",
                      objectFit: "cover",
                      border: "4px solid #f2f2f2",
                    }}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/150";
                    }}
                  />
                </div>
                <Badge color="light-success" className="mb-1">
                  <CheckCircle size={14} className="mr-25" /> Active Patient
                </Badge>

                <h4 className="font-weight-bold text-capitalize">
                  {profileData.fullname || "User Name"}
                </h4>
                <p className="text-muted small">{profileData.email}</p>

                <hr className="my-2" />

                <div className="text-left px-1">
                  <div className="d-flex align-items-center mb-1">
                    <User size={16} className="text-primary mr-1" />
                    <span>{profileData.fullname || "N/A"}</span>
                  </div>
                  <div className="d-flex align-items-center mb-1">
                    <Phone size={16} className="text-primary mr-1" />
                    <span>{profileData.mobileNumber || "N/A"}</span>
                  </div>
                  <div className="d-flex align-items-center mb-1">
                    <Mail size={16} className="text-primary mr-1" />
                    <span>{profileData.email || "N/A"}</span>
                  </div>
                </div>
              </CardBody>
            </Card>
          </Col>

          {/* ===== RIGHT SIDE: EDIT FORM (Doctor Style) ===== */}
          <Col lg="8" md="7">
            <Card className="border-0 shadow-sm">
              <CardHeader className="border-bottom">
                <CardTitle tag="h4">
                  <Settings size={18} className="mr-50 text-primary" /> Edit
                  Profile Details
                </CardTitle>
              </CardHeader>
              <CardBody className="pt-2">
                <Form onSubmit={submitHandler}>
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label className="font-weight-bold">Full Name</Label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={changeHandler}
                          placeholder="Full Name"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label className="font-weight-bold">
                          Email Address
                        </Label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={changeHandler}
                          placeholder="Email"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label className="font-weight-bold">
                          Mobile Number
                        </Label>
                        <Input
                          type="number"
                          name="mobile"
                          value={formData.mobile}
                          onChange={changeHandler}
                          placeholder="Mobile No."
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label className="font-weight-bold">
                          Profile Image
                        </Label>
                        <div className="d-flex align-items-center border rounded px-1 bg-light">
                          <Camera size={18} className="text-muted mr-1" />
                          <Input
                            type="file"
                            onChange={onChangeHandler}
                            className="border-0 bg-transparent py-50"
                          />
                        </div>
                      </FormGroup>
                    </Col>

                    {/* Security Section */}
                    <Col md="12" className="mt-1">
                      <h5 className="text-primary border-bottom pb-50 mb-1">
                        <Lock size={16} /> Security Settings
                      </h5>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label className="font-weight-bold">New Password</Label>
                        <Input
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={changeHandler}
                          placeholder="New Password"
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label className="font-weight-bold">
                          Confirm Password
                        </Label>
                        <Input
                          type="password"
                          name="cnfmPassword"
                          value={formData.cnfmPassword}
                          onChange={changeHandler}
                          placeholder="Confirm Password"
                        />
                      </FormGroup>
                    </Col>

                    <Col md="12" className="mt-2 text-right">
                      <Button color="primary" type="submit" className="px-3">
                        Save Changes
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
    </React.Fragment>
  );
};

export default Profile;