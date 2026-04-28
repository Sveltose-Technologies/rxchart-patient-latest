// // import React from "react";
// // import {
// //   Card,
// //   CardBody,
// //   Input,
// //   Row,
// //   Col,
// //   Button,
// //   UncontrolledDropdown,
// //   DropdownMenu,
// //   DropdownItem,
// //   DropdownToggle,
// // } from "reactstrap";
// // // import axiosConfig from "../../../axiosConfig";
// // import axios from "axios";
// // import { ContextLayout } from "../../../../utility/context/Layout";
// // import { AgGridReact } from "ag-grid-react";
// // import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// // //import classnames from "classnames";
// // import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// // import "../../../../assets/scss/pages/users.scss";
// // import { Route } from "react-router-dom";
// // import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";

// // class PTvideoCallReject extends React.Component {
// //   state = {
// //     rowData: [],
// //     paginationPageSize: 20,
// //     currenPageSize: "",
// //     getPageSize: "",
// //     defaultColDef: {
// //       sortable: true,
// //       editable: true,
// //       resizable: true,
// //       suppressMenu: true,
// //     },
// //     columnDefs: [
// //         {
// //             headerName: "S.No",
// //             valueGetter: "node.rowIndex + 1",
// //             field: "node.rowIndex + 1",
// //             width: 90,
// //             filter: true,
// //             // checkboxSelection: true,
// //             // headerCheckboxSelectionFilteredOnly: true,
// //             // headerCheckboxSelection: true,
// //           },

// //         //   {
// //         //     headerName: "Customer Name",
// //         //     field: "customername",
// //         //     filter: true,
// //         //     width: 180,
// //         //     cellRendererFramework: (params) => {
// //         //       return (
// //         //         <div>
// //         //           <span>{params.data?.userid?.fullname}</span>
// //         //         </div>
// //         //       );
// //         //     },
// //         //   },

// //           {
// //             headerName: "Doctor Name",
// //             field: "astrologername	",
// //             filter: true,
// //             width: 180,
// //             cellRendererFramework: (params) => {
// //               return (
// //                 <div className="d-flex align-items-center cursor-pointer">
// //                   <span>{params.data?.astroid?.fullname}</span>
// //                 </div>
// //               );
// //             },
// //           },
// //           {
// //             headerName: "Date",
// //             field: "time",
// //             filter: true,
// //             width: 170,
// //             cellRendererFramework: (params) => {
// //               return (
// //                 <div>
// //                   <span>{params.data?.DateCreated}</span>
// //                 </div>
// //               );
// //             },
// //           },

// //           // {
// //           //   headerName: "From No",
// //           //   field: "from",
// //           //   filter: true,
// //           //   width: 140,
// //           //   cellRendererFramework: (params) => {
// //           //     return (
// //           //       <div>
// //           //         <span>{params.data?.From}</span>
// //           //       </div>
// //           //     );
// //           //   },
// //           // },
// //           // {
// //           //   headerName: "To Number",
// //           //   field: "To",
// //           //   filter: true,
// //           //   width: 140,
// //           //   cellRendererFramework: (params) => {
// //           //     return (
// //           //       <div>
// //           //         <span>{params.data?.To}</span>
// //           //       </div>
// //           //     );
// //           //   },
// //           // },
// //           {
// //             headerName: "Duration",
// //             field: "To",
// //             filter: true,
// //             width: 120,
// //             cellRendererFramework: (params) => {
// //               return (
// //                 <div>
// //                   <span>{params.data?.Duration} Sec</span>
// //                 </div>
// //               );
// //             },
// //           },
// //           {
// //             headerName: "Amount",
// //             field: "callamount",
// //             filter: true,
// //             width: 160,
// //             cellRendererFramework: (params) => {
// //               return (
// //                 <div>
// //                   <span>{parseInt(params.data?.userdeductedAmt)}</span>
// //                 </div>
// //               );
// //             },
// //           },
// //           {
// //             headerName: "Status",
// //             field: "Status",
// //             filter: true,
// //             width: 120,
// //             cellRendererFramework: (params) => {
// //               return (
// //                 <div>
// //                   {/* <Button size="sm" color="primary"> */}
// //                   <span>
// //                     <b>{params.data?.Status}</b>
// //                   </span>
// //                   {/* </Button> */}
// //                 </div>
// //               );
// //             },
// //           },


// //           {
// //             headerName: "Action",
// //             field: "sortorder",
// //             width: 200,
// //             cellRendererFramework: (params) => {
// //               return (
// //                 <div className="actions cursor-pointer">
// //                   {/* <Route
// //                     render={({ history }) => (
// //                       <Eye
// //                         className="mr-50"
// //                         size="25px"
// //                         color="green"
// //                         onClick={() =>
// //                           history.push(
// //                             `/app/userride/viewUserRide/${params.data._id}`
// //                           )
// //                         }
// //                       />
// //                     )}
// //                   /> */}
// //                   {/* <Route
// //                     render={({ history }) => (
// //                       <Edit
// //                         className="mr-50"
// //                         size="25px"
// //                         color="blue"
// //                         onClick={() => history.push("/app/userride/editUserRide")}
// //                       />
// //                     )}
// //                   /> */}
// //                   <Trash2
// //                     className="mr-50"
// //                     size="25px"
// //                     color="red"
// //                     onClick={() => {
// //                       let selectedData = this.gridApi.getSelectedRows();
// //                       this.runthisfunction(params.data?._id);
// //                       this.gridApi.updateRowData({ remove: selectedData });
// //                     }}
// //                   />
// //                 </div>
// //               );
// //             },
// //           },
// //     ],
// //   };
// //   async componentDidMount() {
// //     let { id } = this.props.match.params;

// //     await axios
// //       .get(`http://3.108.185.7:4000/user/view_onecust/${id}`)
// //       .then((response) => {
// //         let rowData = response.data.data;
// //         console.log(rowData);
// //         this.setState({ rowData });
// //       });

// //     await axios
// //       .get("http://3.108.185.7:4000/admin/allcustomer")
// //       .then((response) => {
// //         let rowData = response.data.data;
// //         console.log(rowData);
// //         this.setState({ rowData });
// //       });
// //   }

// //   async runthisfunction(id) {
// //     console.log(id);
// //     await axios.get(`http://3.108.185.7:4000/admin/delcustomer/${id}`).then(
// //       (response) => {
// //         console.log(response);
// //       },
// //       (error) => {
// //         console.log(error);
// //       }
// //     );
// //   }
// //   onGridReady = (params) => {
// //     this.gridApi = params.api;
// //     this.gridColumnApi = params.columnApi;
// //     this.setState({
// //       currenPageSize: this.gridApi.paginationGetCurrentPage() + 1,
// //       getPageSize: this.gridApi.paginationGetPageSize(),
// //       totalPages: this.gridApi.paginationGetTotalPages(),
// //     });
// //   };
// //   updateSearchQuery = (val) => {
// //     this.gridApi.setQuickFilter(val);
// //   };
// //   filterSize = (val) => {
// //     if (this.gridApi) {
// //       this.gridApi.paginationSetPageSize(Number(val));
// //       this.setState({
// //         currenPageSize: val,
// //         getPageSize: val,
// //       });
// //     }
// //   };
// //   render() {
// //     const { rowData, columnDefs, defaultColDef } = this.state;
// //     return (
// //       console.log(rowData),
// //       (
// //         <div>
// //           <Breadcrumbs
// //             breadCrumbTitle="video Call History"
// //             breadCrumbParent="Video Call"
// //             // breadCrumbActive=" Videocall Report"
// //           />

// //           <Row className="app-user-list">
// //             <Col sm="12"></Col>
// //             <Col sm="12">
// //               <Card>
// //                 <Row className="m-2">
// //                   <Col>
// //                     <h1 sm="6" className="float-left">
// //                       Video Call List
// //                     </h1>
// //                   </Col>
// //                   {/* <Col>
// //                   <Route
// //                     render={({ history }) => (
// //                       <Button
// //                         className=" btn btn-success float-right"
// //                         onClick={() =>
// //                           history.push("/app/astrology/addAstrologer")
// //                         }
// //                       >
// //                         Add
// //                       </Button>
// //                     )}
// //                   />
// //                 </Col> */}
// //                 </Row>
// //                 <CardBody>
// //                   {this.state.rowData === null ? null : (
// //                     <div className="ag-theme-material w-100 my-2 ag-grid-table">
// //                       <div className="d-flex flex-wrap justify-content-between align-items-center">
// //                         <div className="mb-1">
// //                           <UncontrolledDropdown className="p-1 ag-dropdown">
// //                             <DropdownToggle tag="div">
// //                               {this.gridApi
// //                                 ? this.state.currenPageSize
// //                                 : "" * this.state.getPageSize -
// //                                   (this.state.getPageSize - 1)}{" "}
// //                               -{" "}
// //                               {this.state.rowData.length -
// //                                 this.state.currenPageSize *
// //                                   this.state.getPageSize >
// //                               0
// //                                 ? this.state.currenPageSize *
// //                                   this.state.getPageSize
// //                                 : this.state.rowData.length}{" "}
// //                               of {this.state.rowData.length}
// //                               <ChevronDown className="ml-50" size={15} />
// //                             </DropdownToggle>
// //                             <DropdownMenu right>
// //                               <DropdownItem
// //                                 tag="div"
// //                                 onClick={() => this.filterSize(20)}
// //                               >
// //                                 20
// //                               </DropdownItem>
// //                               <DropdownItem
// //                                 tag="div"
// //                                 onClick={() => this.filterSize(50)}
// //                               >
// //                                 50
// //                               </DropdownItem>
// //                               <DropdownItem
// //                                 tag="div"
// //                                 onClick={() => this.filterSize(100)}
// //                               >
// //                                 100
// //                               </DropdownItem>
// //                               <DropdownItem
// //                                 tag="div"
// //                                 onClick={() => this.filterSize(134)}
// //                               >
// //                                 134
// //                               </DropdownItem>
// //                             </DropdownMenu>
// //                           </UncontrolledDropdown>
// //                         </div>
// //                         <div className="d-flex flex-wrap justify-content-between mb-1">
// //                           <div className="table-input mr-1">
// //                             <Input
// //                               placeholder="search..."
// //                               onChange={(e) =>
// //                                 this.updateSearchQuery(e.target.value)
// //                               }
// //                               value={this.state.value}
// //                             />
// //                           </div>
// //                           <div className="export-btn">
// //                             <Button.Ripple
// //                               color="primary"
// //                               onClick={() => this.gridApi.exportDataAsCsv()}
// //                             >
// //                               Export as CSV
// //                             </Button.Ripple>
// //                           </div>
// //                         </div>
// //                       </div>
// //                       <ContextLayout.Consumer>
// //                         {(context) => (
// //                           <AgGridReact
// //                             gridOptions={{}}
// //                             rowSelection="multiple"
// //                             defaultColDef={defaultColDef}
// //                             columnDefs={columnDefs}
// //                             rowData={rowData}
// //                             onGridReady={this.onGridReady}
// //                             colResizeDefault={"shift"}
// //                             animateRows={true}
// //                             floatingFilter={false}
// //                             pagination={true}
// //                             paginationPageSize={this.state.paginationPageSize}
// //                             pivotPanelShow="always"
// //                             enableRtl={context.state.direction === "rtl"}
// //                           />
// //                         )}
// //                       </ContextLayout.Consumer>
// //                     </div>
// //                   )}
// //                 </CardBody>
// //               </Card>
// //             </Col>
// //           </Row>
// //         </div>
// //       )
// //     );
// //   }
// // }
// // export default PTvideoCallReject;


// import React, { useState, useEffect, useRef } from "react";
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
// import axios from "axios";
// import axiosConfig from "../../../../axiosConfig";
// import { ContextLayout } from "../../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../assets/scss/pages/users.scss";
// import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";

// const PTvideoCallReject = ({ match }) => {
//   const [rowData, setRowData] = useState([]);
//   const [paginationPageSize] = useState(20);
//   const [currenPageSize, setCurrenPageSize] = useState(1);
//   const [getPageSize, setGetPageSize] = useState(20);
//   const gridApiRef = useRef(null);

//   const defaultColDef = {
//     sortable: true,
//     editable: true,
//     resizable: true,
//     suppressMenu: true,
//   };

//   const columnDefs = [
//     {
//       headerName: "S.No",
//       valueGetter: "node.rowIndex + 1",
//       field: "node.rowIndex + 1",
//       width: 90,
//       filter: true,
//     },
//     {
//       headerName: "Doctor Name",
//       field: "astrologername",
//       filter: true,
//       width: 180,
//       cellRendererFramework: (params) => (
//         <div className="d-flex align-items-center cursor-pointer">
//           <span>{params.data?.astroid?.fullname}</span>
//         </div>
//       ),
//     },
//     {
//       headerName: "Date",
//       field: "time",
//       filter: true,
//       width: 170,
//       cellRendererFramework: (params) => (
//         <div>
//           <span>{params.data?.DateCreated}</span>
//         </div>
//       ),
//     },
//     {
//       headerName: "Duration",
//       field: "To",
//       filter: true,
//       width: 220,
//       cellRendererFramework: (params) => (
//         <div>
//           <span>{params.data?.Duration} Sec</span>
//         </div>
//       ),
//     },
//     // {
//     //   headerName: "Amount",
//     //   field: "callamount",
//     //   filter: true,
//     //   width: 160,
//     //   cellRendererFramework: (params) => (
//     //     <div>
//     //       <span>{parseInt(params.data?.userdeductedAmt)}</span>
//     //     </div>
//     //   ),
//     // },
//     {
//       headerName: "Status",
//       field: "Status",
//       filter: true,
//       width: 120,
//       cellRendererFramework: (params) => (
//         <div>
//           <span>
//             <b>{params.data?.Status}</b>
//           </span>
//         </div>
//       ),
//     },
//     {
//       headerName: "Action",
//       field: "sortorder",
//       width: 200,
//       cellRendererFramework: (params) => (
//         <div className="actions cursor-pointer">
//           <Trash2
//             className="mr-50"
//             size="25px"
//             color="red"
//             onClick={() => handleDelete(params.data?._id)}
//           />
//         </div>
//       ),
//     },
//   ];

//   useEffect(() => {
//     const fetchData = async () => {
//       // const { id } = match.params;
//       const patient = JSON.parse(localStorage.getItem("userData"))
//       console.log(patient);
    
//       try {
//         const response1 = await axiosConfig.get(`/patientPanel-videoCallHistory/view-patientid/${patient._id}`);
//         // const response2 = await axios.get("http://3.108.185.7:4000/admin/allcustomer");
//         // setRowData([...response1.data.data, ...response2.data.data]);

//         setRowData(response1.data.videoCall)
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`/patientPanel-videoCallHistory/remove/${id}`);
//       setRowData((prevData) => prevData.filter((item) => item._id !== id));
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const onGridReady = (params) => {
//     gridApiRef.current = params.api;
//     setCurrenPageSize(params.api.paginationGetCurrentPage() + 1);
//     setGetPageSize(params.api.paginationGetPageSize());
//   };

//   const updateSearchQuery = (val) => {
//     gridApiRef.current.setQuickFilter(val);
//   };

//   const filterSize = (val) => {
//     if (gridApiRef.current) {
//       gridApiRef.current.paginationSetPageSize(Number(val));
//       setGetPageSize(val);
//     }
//   };

//   return (
//     <div>
//       <Breadcrumbs
//         breadCrumbTitle="Video Call History"
//         breadCrumbParent="Video Call"
//       />

//       <Row className="app-user-list">
//         <Col sm="12">
//           <Card>
//             <Row className="m-2">
//               <Col>
//                 <h1 sm="6" className="float-left">
//                   Video Call List
//                 </h1>
//               </Col>
//             </Row>
//             <CardBody>
//               {rowData === null ? null : (
//                 <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                   <div className="d-flex flex-wrap justify-content-between align-items-center">
//                     <div className="mb-1">
//                       <UncontrolledDropdown className="p-1 ag-dropdown">
//                         <DropdownToggle tag="div">
//                           {currenPageSize} - {Math.min(currenPageSize * getPageSize, rowData.length)} of {rowData.length}
//                           <ChevronDown className="ml-50" size={15} />
//                         </DropdownToggle>
//                         <DropdownMenu right>
//                           {[20, 50, 100, 134].map((size) => (
//                             <DropdownItem
//                               tag="div"
//                               key={size}
//                               onClick={() => filterSize(size)}
//                             >
//                               {size}
//                             </DropdownItem>
//                           ))}
//                         </DropdownMenu>
//                       </UncontrolledDropdown>
//                     </div>
//                     <div className="d-flex flex-wrap justify-content-between mb-1">
//                       <div className="table-input mr-1">
//                         <Input
//                           placeholder="search..."
//                           onChange={(e) => updateSearchQuery(e.target.value)}
//                         />
//                       </div>
//                       <div className="export-btn">
//                         <Button.Ripple
//                           color="primary"
//                           onClick={() => gridApiRef.current.exportDataAsCsv()}
//                         >
//                           Export as CSV
//                         </Button.Ripple>
//                       </div>
//                     </div>
//                   </div>
//                   <ContextLayout.Consumer>
//                     {(context) => (
//                       <AgGridReact
//                         gridOptions={{}}
//                         rowSelection="multiple"
//                         defaultColDef={defaultColDef}
//                         columnDefs={columnDefs}
//                         rowData={rowData}
//                         onGridReady={onGridReady}
//                         colResizeDefault={"shift"}
//                         animateRows={true}
//                         floatingFilter={false}
//                         pagination={true}
//                         paginationPageSize={paginationPageSize}
//                         pivotPanelShow="always"
//                         enableRtl={context.state.direction === "rtl"}
//                       />
//                     )}
//                   </ContextLayout.Consumer>
//                 </div>
//               )}
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default PTvideoCallReject;



import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardBody,
  Input,
  Row,
  Col,
  Button,
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
} from "reactstrap";
import axiosConfig from "../../../../axiosConfig";
import { ContextLayout } from "../../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Trash2, ChevronDown } from "react-feather";
import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../assets/scss/pages/users.scss";
import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";
import Swal from "sweetalert2";

// PDF के लिए सही Imports
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const PTvideocallhistory = () => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize] = useState(20);
  const [currentPageSize, setCurrentPageSize] = useState(1);
  const [getPageSize, setGetPageSize] = useState(20);
  const gridApiRef = useRef(null);

  const defaultColDef = {
    sortable: true,
    editable: false,
    resizable: true,
    suppressMenu: true,
    filter: true,
  };

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      width: 90,
    },
    {
      headerName: "Doctor Name",
      field: "doctorName",
      filter: true,
      width: 200,
    },
    {
      headerName: "Patient Name",
      field: "patientName",
      filter: true,
      width: 200,
    },
    {
      headerName: "Date",
      field: "date",
      filter: true,
      width: 170,
    },
    {
      headerName: "Duration",
      field: "duration",
      filter: true,
      width: 150,
    },
    {
      headerName: "Amount",
      field: "amount",
      filter: true,
      width: 130,
      cellRendererFramework: (params) => (
        <span>₹{params.data?.amount}</span>
      ),
    },
    {
      headerName: "Action",
      width: 120,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer text-center">
          <Trash2
            size="22px"
            color="red"
            onClick={() => handleDelete(params.data._id)}
          />
        </div>
      ),
    },
  ];

  // 1. Get API: Fetching List
  const fetchData = async () => {
    const patient = JSON.parse(localStorage.getItem("userData"));
    if (patient && patient._id) {
      console.log("1. Calling View API for Patient ID:", patient._id)   ;
      try {
        const response = await axiosConfig.get(`/patientPanel-videoCallHistory/view-patientid/${patient._id}`);
        console.log("2. API Success Response:", response.data);
        
        // आपके रिस्पॉन्स के अनुसार 'videoCall' एरे को सेट करना
        setRowData(response.data.videoCall || []);
      } catch (error) {
        console.log("2. API Error:", error.response);
        setRowData([]);
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 2. Delete API: Removing Record
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this video call history?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          console.log("3. Deleting ID:", id);
          await axiosConfig.get(`/patientPanel-videoCallHistory/remove/${id}`);
          Swal.fire("Deleted!", "Record has been removed.", "success");
          fetchData(); // लिस्ट को रिफ्रेश करें
        } catch (error) {
          console.error("Delete Error:", error);
          Swal.fire("Error!", "Failed to delete record.", "error");
        }
      }
    });
  };

  // 3. Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    const tableColumn = ["S.No", "Doctor", "Patient", "Date", "Duration", "Amount"];
    const tableRows = rowData.map((row, index) => [
      index + 1,
      row.doctorName || "N/A",
      row.patientName || "N/A",
      row.date || "N/A",
      row.duration || "N/A",
      row.amount || 0,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.text("Video Call History Report", 14, 15);
    doc.save("VideoCall_History.pdf");
  };

  const onGridReady = (params) => {
    gridApiRef.current = params.api;
    setCurrentPageSize(params.api.paginationGetCurrentPage() + 1);
    setGetPageSize(params.api.paginationGetPageSize());
  };

  return (
    <div>
      <Breadcrumbs
        breadCrumbTitle="Video Call History"
        breadCrumbParent="Home"
        breadCrumbActive="Video Call List"
      />

      <Row className="app-user-list">
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1 className="float-left">Video Call History</h1>
              </Col>
            </Row>
            <CardBody>
              <div className="ag-theme-material w-100 my-2 ag-grid-table">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-1">
                  <div className="mb-1">
                    <UncontrolledDropdown className="p-1 ag-dropdown border rounded cursor-pointer">
                      <DropdownToggle tag="div">
                        {currentPageSize} of {Math.ceil(rowData.length / getPageSize) || 1}
                        <ChevronDown className="ml-50" size={15} />
                      </DropdownToggle>
                      <DropdownMenu right>
                        {[20, 50, 100].map((size) => (
                          <DropdownItem
                            key={size}
                            tag="div"
                            onClick={() => {
                              gridApiRef.current.paginationSetPageSize(size);
                              setGetPageSize(size);
                            }}
                          >
                            {size}
                          </DropdownItem>
                        ))}
                      </DropdownMenu>
                    </UncontrolledDropdown>
                  </div>
                  <div className="d-flex flex-wrap mb-1">
                    <Input
                      placeholder="search..."
                      className="mr-1"
                      style={{ width: "200px" }}
                      onChange={(e) => gridApiRef.current.setQuickFilter(e.target.value)}
                    />
                    <Button.Ripple
                      color="danger"
                      onClick={exportToPDF}
                    >
                      Download PDF
                    </Button.Ripple>
                  </div>
                </div>
                <ContextLayout.Consumer>
                  {(context) => (
                    <AgGridReact
                      gridOptions={{}}
                      defaultColDef={defaultColDef}
                      columnDefs={columnDefs}
                      rowData={rowData}
                      onGridReady={onGridReady}
                      pagination={true}
                      paginationPageSize={paginationPageSize}
                      animateRows={true}
                      enableRtl={context.state.direction === "rtl"}
                    />
                  )}
                </ContextLayout.Consumer>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default PTvideocallhistory;