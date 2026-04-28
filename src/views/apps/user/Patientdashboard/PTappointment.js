// import React from "react";
// import {
//   Card,
//   CardBody,
//   Input,
//   Row,
//   Col,
//   Button,
//   UncontrolledDropdown,
//   DropdownMenu,
//   DropdownItem,
//   DropdownToggle,
// } from "reactstrap";
// import ReactHtmlParser from "react-html-parser";

// import axiosConfig from "../../../../axiosConfig";
// // import axios from "axios";
// import { ContextLayout } from "../../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// //import classnames from "classnames";
// import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";

// class PTappointlist extends React.Component {
//   state = {
//     rowData: [],
//     paginationPageSize: 20,
//     currenPageSize: "",
//     getPageSize: "",
//     defaultColDef: {
//       sortable: true,
//       editable: true,
//       resizable: true,
//       suppressMenu: true,
//     },
//     columnDefs: [
//       {
//         headerName: "S.No",
//         valueGetter: "node.rowIndex + 1",
//         field: "node.rowIndex + 1",
//         width: 100,
//         filter: true,
//       },
//       // {
//       //   headerName: "Image",
//       //   field: "poojaimg",
//       //   filter: false,
//       //   width: 120,
//       //   setColumnVisible: false,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div className="d-flex align-items-center cursor-pointer">
//       //         {params.data.poojaimg.map((i) => (
//       //           <img
//       //             className=" rounded-circle  mr-3"
//       //             src={i}
//       //             alt="user avatar"
//       //             height="40"
//       //             width="40"
//       //           />
//       //         ))}
//       //       </div>
//       //     );
//       //   },
//       // },
//       {
//         headerName: "Appointments Type",
//         field: "customername",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data?.appointmentType}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Doctor Name",
//         field: "customername",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//              <span>{params.data?.doctorId?.fullname}</span>
//             </div>
//           );
//         },
//       },
//       // {
//       //   headerName: "Amount",
//       //   field: "customername",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.pooja_type?.pooja_name}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       {
//         headerName: "Date",
//         field: "pooja_price",
//         filter: true,
//         width: 150,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//              <span>{params.data?.date}</span>
//             </div>
//           );
//         },
//       },
//       {
//         headerName: "Time",
//         field: "pooja_price",
//         filter: true,
//         width: 180,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//              <span>{params.data?.time}</span>
//             </div>
//           );
//         },
//       },

//       // {
//       //   headerName: "Date",
//       //   field: "desc",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div className="d-flex align-items-center cursor-pointer">
//       //         <span>{ReactHtmlParser(params.data.desc)}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       {
//         headerName: "Status",
//         field: "city",
//         filter: true,
//         width: 100,
//         cellRendererFramework: (params) => {
//           return (
//             <div>
//               <span>{params.data.status}</span>
//             </div>
//           );
//         },
//       },

//       // {
//       //   headerName: "Location  ",
//       //   field: "location",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.location}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       // {
//       //   headerName: "Current Location  ",
//       //   field: "fullfill_location",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.fullfill_location}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Benefits  ",
//       //   field: "benefits",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.benefits}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Duration  ",
//       //   field: "duration",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.duration}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Time Slot  ",
//       //   field: "time_slots",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div>
//       //         <span>{params.data.time_slots}</span>
//       //       </div>
//       //     );
//       //   },
//       // },
//       // {
//       //   headerName: "Live Streaming",
//       //   field: "liveStreaming",
//       //   filter: true,
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return params.data.liveStreaming === true ? (
//       //       <div className="badge badge-pill badge-success">
//       //         <span>{"Available"}</span>
//       //       </div>
//       //     ) : (
//       //       <div className="badge badge-pill badge-warning">
//       //         <span>{"Unavailable"}</span>
//       //       </div>
//       //     );
//       //   },
//       // },

//       // {
//       //   headerName: "Action",
//       //   field: "sortorder",
//       //   width: 150,
//       //   cellRendererFramework: (params) => {
//       //     return (
//       //       <div className="actions cursor-pointer">
//       //         <Route
//       //           render={({ history }) => (
//       //             <Eye
//       //               className="mr-50"
//       //               size="25px"
//       //               color="green"
//       //               onClick={() =>
//       //                 history.push(
//       //                   `/app/event/bookEvent/viewBookEvent/${params.data._id}`
//       //                 )
//       //               }
//       //             />
//       //           )}
//       //         />
//       //         <Route
//       //           render={({ history }) => (
//       //             <Edit
//       //               className="mr-50"
//       //               size="25px"
//       //               color="blue"
//       //               onClick={() =>
//       //                 history.push(
//       //                   `/app/event/bookEvent/editBookEvent/${params.data._id}`
//       //                 )
//       //               }
//       //             />
//       //           )}
//       //         />
//       //         <Trash2
//       //           className="mr-50"
//       //           size="25px"
//       //           color="red"
//       //           onClick={() => {
//       //             let selectedData = this.gridApi.getSelectedRows();
//       //             this.runthisfunction(params.data._id);
//       //             this.gridApi.updateRowData({ remove: selectedData });
//       //           }}
//       //         />
//       //       </div>
//       //     );
//       //   },
//       // },
//     ],
//   };
//   async componentDidMount() {
//     // let { id } = this.props.match.params;
//     const patient = JSON.parse(localStorage.getItem("userData"))
//     await axiosConfig.get(`/patientPanel-appointment/viewPatientId/${patient._id}`).then((response) => {
//       let rowData = response.data.appointments;
//       console.log(rowData);
//       this.setState({ rowData });
//     });
//   }

//   async runthisfunction(id) {
//     console.log(id);
//     await axiosConfig.get(`/admin/admin_dlt_event/${id}`).then(
//       (response) => {
//         console.log(response);
//       },
//       (error) => {
//         console.log(error);
//       }
//     );
//   }
//   onGridReady = (params) => {
//     this.gridApi = params.api;
//     this.gridColumnApi = params.columnApi;
//     this.setState({
//       currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
//       getPageSize: this.gridApi.paginationGetPageSize(),
//       totalPages: this.gridApi.paginationGetTotalPages(),
//     });
//   };
//   updateSearchQuery = (val) => {
//     this.gridApi.setQuickFilter(val);
//   };
//   filterSize = (val) => {
//     if (this.gridApi) {
//       this.gridApi.paginationSetPageSize(Number(val));
//       this.setState({
//         currenPageSize: val,
//         getPageSize: val,
//       });
//     }
//   };
//   render() {
//     const { rowData, columnDefs, defaultColDef } = this.state;
//     return (
//       console.log(rowData),
//       (
//         <div>
//           <Breadcrumbs
//             breadCrumbTitle="Appointment Management"
//             breadCrumbParent="Home"
//             breadCrumbActive="Appointments List"
//           />

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
//                 <Row className="m-2">
//                   <Col>
//                     <h1 sm="6" className="float-left">
//                     Appointments List
//                     </h1>
//                   </Col>
//                   <Col>
//                     <Route
//                       render={({ history }) => (
//                         <Button
//                           className=" btn btn-success float-right"
//                           // onClick={() =>
//                           //   history.push("/app/event/bookEvent/addBookEvent")
//                           // }
//                         >
//                           Add
//                         </Button>
//                       )}
//                     />
//                   </Col>
//                 </Row>
//                 <CardBody>
//                   {this.state.rowData === null ? null : (
//                     <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                       <div className="d-flex flex-wrap justify-content-between align-items-center">
//                         <div className="mb-1">
//                           <UncontrolledDropdown className="p-1 ag-dropdown">
//                             <DropdownToggle tag="div">
//                               {this.gridApi
//                                 ? this.state.currenPageSize
//                                 : "" * this.state.getPageSize -
//                                   (this.state.getPageSize - 1)}{" "}
//                               -{" "}
//                               {this.state.rowData.length -
//                                 this.state.currenPageSize *
//                                   this.state.getPageSize >
//                               0
//                                 ? this.state.currenPageSize *
//                                   this.state.getPageSize
//                                 : this.state.rowData.length}{" "}
//                               of {this.state.rowData.length}
//                               <ChevronDown className="ml-50" size={15} />
//                             </DropdownToggle>
//                             <DropdownMenu right>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(20)}
//                               >
//                                 20
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(50)}
//                               >
//                                 50
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(100)}
//                               >
//                                 100
//                               </DropdownItem>
//                               <DropdownItem
//                                 tag="div"
//                                 onClick={() => this.filterSize(134)}
//                               >
//                                 134
//                               </DropdownItem>
//                             </DropdownMenu>
//                           </UncontrolledDropdown>
//                         </div>
//                         <div className="d-flex flex-wrap justify-content-between mb-1">
//                           <div className="table-input mr-1">
//                             <Input
//                               placeholder="search..."
//                               onChange={(e) =>
//                                 this.updateSearchQuery(e.target.value)
//                               }
//                               value={this.state.value}
//                             />
//                           </div>
//                           <div className="export-btn">
//                             <Button.Ripple
//                               color="primary"
//                               onClick={() => this.gridApi.exportDataAsCsv()}
//                             >
//                               Export as CSV
//                             </Button.Ripple>
//                           </div>
//                         </div>
//                       </div>
//                       <ContextLayout.Consumer>
//                         {(context) => (
//                           <AgGridReact
//                             gridOptions={{}}
//                             rowSelection="multiple"
//                             defaultColDef={defaultColDef}
//                             columnDefs={columnDefs}
//                             rowData={rowData}
//                             onGridReady={this.onGridReady}
//                             colResizeDefault={"shift"}
//                             animateRows={true}
//                             floatingFilter={false}
//                             pagination={true}
//                             paginationPageSize={this.state.paginationPageSize}
//                             pivotPanelShow="always"
//                             enableRtl={context.state.direction === "rtl"}
//                           />
//                         )}
//                       </ContextLayout.Consumer>
//                     </div>
//                   )}
//                 </CardBody>
//               </Card>
//             </Col>
//           </Row>
//         </div>
//       )
//     );
//   }
// }
// export default PTappointlist;



import React from "react";
import {
  Card, CardBody, Input, Row, Col, Button,
  UncontrolledDropdown, DropdownMenu, DropdownItem, DropdownToggle,
  Form, Label
} from "reactstrap";
import axiosConfig from "../../../../axiosConfig";
import { ContextLayout } from "../../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Trash2, ChevronDown } from "react-feather";
import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../assets/scss/pages/users.scss";
import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";
import Swal from "sweetalert2";

class PTappointlist extends React.Component {
  state = {
    rowData: [],
    doctorsList: [],
    showAddForm: false,
    
    // --- API Parameters ---
    patientId: "",
    fullName: "",
    dob: "",
    mobileNumber: "",
    address: "",
    appointmentType: "",
    preferredDoctor: "", 
    bloodGroup: "",
    age: "",
    gender: "",
    relationWithPatient: "",
    emergencyMobileNo: "",
    aboutDiseases: "",
    CurrentMedications: "",
    resionForSeeingDoc: "",
    doctorId: "",
    doctorName: "",
    date: "",
    time: "",

    paginationPageSize: 20,
    currenPageSize: "",
    getPageSize: "",
    defaultColDef: { sortable: true, editable: true, resizable: true, filter: true },
    columnDefs: [
      { headerName: "S.No", valueGetter: "node.rowIndex + 1", width: 80 },
      { headerName: "Patient Name", field: "fullName", width: 150 },
      { headerName: "Type", field: "appointmentType", width: 120 },
      { headerName: "Doctor", field: "doctorName", width: 150 },
      { headerName: "Date", field: "date", width: 120 },
      { headerName: "Time", field: "time", width: 120 },
      { headerName: "Status", field: "status", width: 120 },
      {
        headerName: "Action",
        width: 100,
        cellRendererFramework: (params) => (
          <Trash2 
            className="cursor-pointer" 
            size="20" 
            color="red" 
            onClick={() => this.deleteAppointment(params.data._id)} // असली डिलीट फंक्शन
          />
        ),
      },
    ],
  };

  componentDidMount() {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (userData) {
      this.setState({ 
        patientId: userData._id,
        fullName: userData.name || "",
        mobileNumber: userData.mobileNumber || ""
      });
      this.getDoctorsList();
      this.getAppointments(userData._id);
    }
  }

  getDoctorsList = () => {
    console.log("2. Fetching Doctors...");
    axiosConfig.get("/doctorPanel/viewAll")
      .then((res) => {
        this.setState({ doctorsList: res.data.data || [] });
      })
      .catch((err) => console.log("Doctor API Error:", err.response));
  };

  getAppointments = (id) => {
    console.log("4. Fetching Appointments for Patient:", id);
    axiosConfig.get(`/patientPanel-appointment/viewPatientId/${id}`)
      .then((res) => {
        console.log("5. Appointments Response Success:", res.data);
        this.setState({ rowData: res.data.appointments || [] });
      })
      .catch((err) => {
        console.log("5. List API Error:", err.response);
        this.setState({ rowData: [] });
      });
  }

  // --- DELETE FUNCTIONALITY ---
  deleteAppointment = (id) => {
    console.log("8. Delete Button Clicked for ID:", id);
    
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this appointment permanently?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        // डिलीट के लिए कॉल
        console.log(`9. Requesting DELETE at: /patientPanel-appointment/remove/${id}`);
        
        axiosConfig
          .delete(`/patientPanel-appointment/remove/${id}`) // जैसा आपने बताया
          .then((res) => {
            console.log("10. Delete Success Response:", res.data);
            Swal.fire("Deleted!", "Appointment has been removed.", "success");
            this.getAppointments(this.state.patientId); // लिस्ट रिफ्रेश करें
          })
          .catch((err) => {
            console.log("10. Delete Error Response:", err.response);
            // कुछ केस में API delete के बजाय get मांगती है, अगर 404/405 आए तो check करें
            Swal.fire("Error!", "Failed to delete. Check console.", "error");
          });
      }
    });
  };

  changeHandler = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleDoctorChange = (e) => {
    const selectedDoc = this.state.doctorsList.find(doc => doc._id === e.target.value);
    if (selectedDoc) {
      this.setState({
        preferredDoctor: selectedDoc._id,
        doctorId: selectedDoc._id,
        doctorName: selectedDoc.fullname
      });
    }
  };

  submitHandler = (e) => {
    e.preventDefault();
    const { 
      patientId, fullName, dob, mobileNumber, address, appointmentType, 
      preferredDoctor, bloodGroup, age, gender, relationWithPatient, 
      emergencyMobileNo, aboutDiseases, CurrentMedications, resionForSeeingDoc,
      doctorId, doctorName, date, time 
    } = this.state;

    const payload = {
      patientId, fullName, dob, mobileNumber, address, appointmentType,
      preferredDoctor, bloodGroup, age, gender, relationWithPatient,
      emergencyMobileNo, aboutDiseases, CurrentMedications, resionForSeeingDoc,
      doctorId, doctorName, date, time
    };

    console.log("6. Submitting ADD Payload:", payload);

    axiosConfig.post("/patientPanel-appointment/add", payload)
      .then((res) => {
        console.log("7. Add Success:", res.data);
        Swal.fire("Success", "Appointment Booked", "success");
        this.setState({ showAddForm: false });
        this.getAppointments(patientId);
      })
      .catch((err) => {
        console.log("7. Add Error:", err.response);
        Swal.fire("Error", "Check console", "error");
      });
  };

  onGridReady = (params) => {
    this.gridApi = params.api;
    this.setState({
      currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
      getPageSize: this.gridApi.paginationGetPageSize(),
    });
  };

  render() {
    const { rowData, columnDefs, doctorsList, showAddForm } = this.state;
    return (
      <div>
        <Breadcrumbs breadCrumbTitle="Appointment" breadCrumbParent="Home" breadCrumbActive="List" />

        <Row>
          <Col sm="12">
            <Card>
              <div className="d-flex justify-content-between align-items-center p-2">
                <h3>{showAddForm ? "Add Appointment" : "Appointment List"}</h3>
                <Button color="primary" onClick={() => this.setState({ showAddForm: !showAddForm })}>
                  {showAddForm ? "Back" : "+ Add Appointment"}
                </Button>
              </div>

              <CardBody>
                {showAddForm ? (
                  <Form onSubmit={this.submitHandler}>
                    {/* ... (पुराना फॉर्म कोड जो मैंने पहले दिया था) ... */}
                    <Row>
                      <Col md="4"><Label>Full Name</Label><Input name="fullName" value={this.state.fullName} onChange={this.changeHandler} required /></Col>
                      <Col md="4"><Label>Age</Label><Input type="number" name="age" onChange={this.changeHandler} required /></Col>
                      <Col md="4"><Label>Gender</Label>
                        <Input type="select" name="gender" onChange={this.changeHandler} required>
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                        </Input>
                      </Col>
                      <Col md="4" className="mt-1"><Label>Mobile</Label><Input name="mobileNumber" value={this.state.mobileNumber} onChange={this.changeHandler} required /></Col>
                      <Col md="4" className="mt-1"><Label>Select Doctor</Label>
                        <Input type="select" name="preferredDoctor" onChange={this.handleDoctorChange} required>
                          <option value="">--Select Doctor--</option>
                          {doctorsList.map(doc => <option key={doc._id} value={doc._id}>{doc.fullname}</option>)}
                        </Input>
                      </Col>
                      <Col md="4" className="mt-1"><Label>Date</Label><Input type="date" name="date" onChange={this.changeHandler} required /></Col>
                      <Col md="12" className="mt-2 text-right">
                        <Button color="success" type="submit">Save Appointment</Button>
                      </Col>
                    </Row>
                  </Form>
                ) : (
                  <div className="ag-theme-material w-100 ag-grid-table">
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-1">
                      <UncontrolledDropdown className="p-1 ag-dropdown">
                        <DropdownToggle tag="div" className="cursor-pointer">
                          Show: {this.state.paginationPageSize} <ChevronDown size={15} />
                        </DropdownToggle>
                        <DropdownMenu right>
                          <DropdownItem onClick={() => this.gridApi.paginationSetPageSize(20)}>20</DropdownItem>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                      <Input className="w-25" placeholder="Search..." onChange={(e) => this.gridApi.setQuickFilter(e.target.value)} />
                    </div>
                    <ContextLayout.Consumer>
                      {context => (
                        <AgGridReact
                          defaultColDef={this.state.defaultColDef}
                          columnDefs={columnDefs}
                          rowData={rowData}
                          onGridReady={this.onGridReady}
                          pagination={true}
                          paginationPageSize={this.state.paginationPageSize}
                          animateRows={true}
                          enableRtl={context.state.direction === "rtl"}
                        />
                      )}
                    </ContextLayout.Consumer>
                  </div>
                )}
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
    );
  }
}
export default PTappointlist;