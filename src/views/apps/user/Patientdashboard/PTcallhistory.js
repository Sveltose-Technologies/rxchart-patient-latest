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
// // import axios from "axios";
// // import axiosConfig from "../../../../axiosConfig";
// // import { ContextLayout } from "../../../../utility/context/Layout";
// // import { AgGridReact } from "ag-grid-react";
// // import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// // import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// // import "../../../../assets/scss/pages/users.scss";
// // import { Route } from "react-router-dom";
// // import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";

// // class PTCallhistorymanagement extends React.Component {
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
// //       {
// //         headerName: "S.No",
// //         valueGetter: "node.rowIndex + 1",
// //         field: "node.rowIndex + 1",
// //         width: 90,
// //         filter: true,
// //         // checkboxSelection: true,
// //         // headerCheckboxSelectionFilteredOnly: true,
// //         // headerCheckboxSelection: true,
// //       },

// //     //   {
// //     //     headerName: "Customer Name",
// //     //     field: "customername",
// //     //     filter: true,
// //     //     width: 180,
// //     //     cellRendererFramework: (params) => {
// //     //       return (
// //     //         <div>
// //     //           <span>{params.data?.userid?.fullname}</span>
// //     //         </div>
// //     //       );
// //     //     },
// //     //   },

// //       {
// //         headerName: "Doctor Name",
// //         field: "astrologername	",
// //         filter: true,
// //         width: 180,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div className="d-flex align-items-center cursor-pointer">
// //               <span>{params.data?.astroid?.fullname}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         headerName: "Date",
// //         field: "time",
// //         filter: true,
// //         width: 170,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               <span>{params.data?.DateCreated}</span>
// //             </div>
// //           );
// //         },
// //       },

// //       // {
// //       //   headerName: "From No",
// //       //   field: "from",
// //       //   filter: true,
// //       //   width: 140,
// //       //   cellRendererFramework: (params) => {
// //       //     return (
// //       //       <div>
// //       //         <span>{params.data?.From}</span>
// //       //       </div>
// //       //     );
// //       //   },
// //       // },
// //       // {
// //       //   headerName: "To Number",
// //       //   field: "To",
// //       //   filter: true,
// //       //   width: 140,
// //       //   cellRendererFramework: (params) => {
// //       //     return (
// //       //       <div>
// //       //         <span>{params.data?.To}</span>
// //       //       </div>
// //       //     );
// //       //   },
// //       // },
// //       {
// //         headerName: "Duration",
// //         field: "To",
// //         filter: true,
// //         width: 120,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               <span>{params.data?.Duration} Sec</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         headerName: "Amount",
// //         field: "callamount",
// //         filter: true,
// //         width: 160,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               <span>{parseInt(params.data?.userdeductedAmt)}</span>
// //             </div>
// //           );
// //         },
// //       },
// //       {
// //         headerName: "Status",
// //         field: "Status",
// //         filter: true,
// //         width: 120,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div>
// //               {/* <Button size="sm" color="primary"> */}
// //               <span>
// //                 <b>{params.data?.Status}</b>
// //               </span>
// //               {/* </Button> */}
// //             </div>
// //           );
// //         },
// //       },


// //       {
// //         headerName: "Action",
// //         field: "sortorder",
// //         width: 200,
// //         cellRendererFramework: (params) => {
// //           return (
// //             <div className="actions cursor-pointer">
// //               {/* <Route
// //                 render={({ history }) => (
// //                   <Eye
// //                     className="mr-50"
// //                     size="25px"
// //                     color="green"
// //                     onClick={() =>
// //                       history.push(
// //                         `/app/userride/viewUserRide/${params.data._id}`
// //                       )
// //                     }
// //                   />
// //                 )}
// //               /> */}
// //               {/* <Route
// //                 render={({ history }) => (
// //                   <Edit
// //                     className="mr-50"
// //                     size="25px"
// //                     color="blue"
// //                     onClick={() => history.push("/app/userride/editUserRide")}
// //                   />
// //                 )}
// //               /> */}
// //               <Trash2
// //                 className="mr-50"
// //                 size="25px"
// //                 color="red"
// //                 onClick={() => {
// //                   let selectedData = this.gridApi.getSelectedRows();
// //                   this.runthisfunction(params.data?._id);
// //                   this.gridApi.updateRowData({ remove: selectedData });
// //                 }}
// //               />
// //             </div>
// //           );
// //         },
// //       },
// //     ],
// //   };
// //   async componentDidMount() {
// //     let { id } = this.props.match.params;

// //     await axiosConfig.get(`/view-by-doc/${id}`).then((response) => {
// //       let rowData = response.data.data;
// //       console.log(rowData);
// //       this.setState({ rowData });
// //     });
// //   }

// //   async runthisfunction(id) {
// //     console.log(id);
// //     await axiosConfig.get(`/user/dlCallHistory/${id}`).then(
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
// //             breadCrumbTitle="Call History"
// //             breadCrumbParent="Call History List"
// //             // breadCrumbActive=" Complete Call "
// //           />

// //           <Row className="app-user-list">
// //             <Col sm="12"></Col>
// //             <Col sm="12">
// //               <Card>
// //                 <Row className="m-2">
// //                   <Col>
// //                     <h1 sm="6" className="float-left">
// //                    Patient Call History
// //                     </h1>
// //                   </Col>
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
// // export default PTCallhistorymanagement;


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
// import { Trash2, ChevronDown } from "react-feather";
// import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../assets/scss/pages/users.scss";
// import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";

// const PTCallhistorymanagement = (props) => {
//   const [rowData, setRowData] = useState([]);
//   const [paginationPageSize, setPaginationPageSize] = useState(20);
//   const [currentPageSize, setCurrentPageSize] = useState(1);
//   const [getPageSize, setGetPageSize] = useState(20);
//   const gridApiRef = useRef(null);
//   const gridColumnApiRef = useRef(null);

//   const defaultColDef = {
//     sortable: true,
//     editable: false,
//     resizable: true,
//     suppressMenu: true,
//   };

//   const columnDefs = [
//     {
//       headerName: "S.No",
//       valueGetter: "node.rowIndex + 1",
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
//           <span>{params.data?.doctorName}</span>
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
//           <span>{params.data?.date}</span>
//         </div>
//       ),
//     },
//     {
//       headerName: "Duration",
//       field: "Duration",
//       filter: true,
//       width: 220,
//       cellRendererFramework: (params) => (
//         <div>
//           <span>{params.data?.duration} Sec</span>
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
//     //       <span>{parseInt(params.data?.amount, 10)}</span>
//     //     </div>
//     //   ),
//     // },
//     // {
//     //   headerName: "Status",
//     //   field: "Status",
//     //   filter: true,
//     //   width: 120,
//     //   cellRendererFramework: (params) => (
//     //     <div>
//     //       <span>
//     //         <b>{params.data?.Status}</b>
//     //       </span>
//     //     </div>
//     //   ),
//     // },
//     {
//       headerName: "Action",
//       field: "sortorder",
//       width: 200,
//       cellRendererFramework: (params) => (
//         <div className="actions cursor-pointer">
//           <Trash2
//             className="mr-50"
//             size={25}
//             color="red"
//             onClick={() => deleteCallHistory(params.data?._id)}
//           />
//         </div>
//       ),
//     },
//   ];

//   useEffect(() => {
//     const fetchData = async () => {
//       const patient = JSON.parse(localStorage.getItem("userData"));
//       if (!patient?._id) return;
//       try {
//         const response = await axiosConfig.get(`/patientPanel-callHistory/view-by-doc/${patient._id}`);
//         setRowData(response.data.history);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };
//     fetchData();
//   }, []);

//   const deleteCallHistory = async (id) => {
//     try {
//       await axiosConfig.delete(`/patientPanel-callHistory/remove/${id}`);
//       setRowData((prevData) => prevData.filter((row) => row._id !== id));
//     } catch (error) {
//       console.error("Error deleting call history:", error);
//     }
//   };

//   const onGridReady = (params) => {
//     gridApiRef.current = params.api;
//     gridColumnApiRef.current = params.columnApi;
//     setCurrentPageSize(params.api.paginationGetCurrentPage() + 1);
//     setGetPageSize(params.api.paginationGetPageSize());
//   };

//   const updateSearchQuery = (val) => {
//     if (gridApiRef.current) {
//       gridApiRef.current.setQuickFilter(val);
//     }
//   };

//   const filterSize = (val) => {
//     if (gridApiRef.current) {
//       gridApiRef.current.paginationSetPageSize(Number(val));
//       setPaginationPageSize(Number(val));
//     }
//   };

//   return (
//     <div>
//       <Breadcrumbs
//         breadCrumbTitle="Call History"
//         breadCrumbParent="Call History List"
//       />

//       <Row className="app-user-list">
//         <Col sm="12">
//           <Card>
//             <Row className="m-2">
//               <Col>
//                 <h1 className="float-left">Patient Call History</h1>
//               </Col>
//             </Row>
//             <CardBody>
//               {rowData.length > 0 && (
//                 <div className="ag-theme-material w-100 my-2 ag-grid-table">
//                   <div className="d-flex flex-wrap justify-content-between align-items-center">
//                     <div className="mb-1">
//                       <UncontrolledDropdown className="p-1 ag-dropdown">
//                         <DropdownToggle tag="div">
//                           {`${currentPageSize} - ${
//                             rowData.length - currentPageSize * getPageSize > 0
//                               ? currentPageSize * getPageSize
//                               : rowData.length
//                           } of ${rowData.length}`}
//                           <ChevronDown className="ml-50" size={15} />
//                         </DropdownToggle>
//                         <DropdownMenu right>
//                           {[20, 50, 100, rowData.length].map((size) => (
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
//                           placeholder="Search..."
//                           onChange={(e) => updateSearchQuery(e.target.value)}
//                         />
//                       </div>
//                       <div className="export-btn">
//                         <Button.Ripple
//                           color="primary"
//                           onClick={() =>
//                             gridApiRef.current.exportDataAsCsv()
//                           }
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
//                         colResizeDefault="shift"
//                         animateRows
//                         floatingFilter={false}
//                         pagination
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

// export default PTCallhistorymanagement;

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

// PDF के लिए Imports
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const PTCallhistorymanagement = (props) => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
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
      width: 250,
      cellRendererFramework: (params) => (
        <span>{params.data?.doctorName || "N/A"}</span>
      ),
    },
    {
      headerName: "Date",
      field: "date",
      filter: true,
      width: 200,
    },
    {
      headerName: "Duration",
      field: "duration",
      filter: true,
      width: 200,
      cellRendererFramework: (params) => (
        <span>{params.data?.duration} Sec</span>
      ),
    },
    {
      headerName: "Action",
      width: 150,
      cellRendererFramework: (params) => (
        <div className="actions cursor-pointer text-center">
          <Trash2
            size={22}
            color="red"
            onClick={() => handleDelete(params.data?._id)}
          />
        </div>
      ),
    },
  ];

  const fetchData = async () => {
    const patient = JSON.parse(localStorage.getItem("userData"));
    if (!patient?._id) return;
    try {
      console.log("1. Fetching Call History for:", patient._id);
      const response = await axiosConfig.get(`/patientPanel-callHistory/view-by-doc/${patient._id}`);
      console.log("2. API Response:", response.data);
      setRowData(response.data.history || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      setRowData([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- DELETE FUNCTION WITH SWAL ---
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this call history record?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          console.log("3. Deleting ID:", id);
          // आपके पिछले API पैटर्न के अनुसार GET का उपयोग कर रहा हूँ, 
          // अगर यह काम न करे तो .delete का उपयोग करें
          await axiosConfig.get(`/patientPanel-callHistory/remove/${id}`);
          Swal.fire("Deleted!", "Record has been deleted.", "success");
          fetchData(); // लिस्ट रिफ्रेश करें
        } catch (error) {
          console.error("Error deleting:", error);
          Swal.fire("Error!", "Failed to delete record.", "error");
        }
      }
    });
  };

  // --- PDF EXPORT FUNCTION ---
  const exportToPDF = () => {
    console.log("Exporting to PDF...");
    const doc = new jsPDF();
    const tableColumn = ["S.No", "Doctor Name", "Date", "Duration"];
    const tableRows = rowData.map((row, index) => [
      index + 1,
      row.doctorName || "N/A",
      row.date || "N/A",
      row.duration + " Sec",
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.text("Patient Call History Report", 14, 15);
    doc.save("Call_History_Report.pdf");
  };

  const onGridReady = (params) => {
    gridApiRef.current = params.api;
    setCurrentPageSize(params.api.paginationGetCurrentPage() + 1);
    setGetPageSize(params.api.paginationGetPageSize());
  };

  return (
    <div>
      <Breadcrumbs
        breadCrumbTitle="Call History"
        breadCrumbParent="Call History List"
      />

      <Row className="app-user-list">
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1 className="float-left">Patient Call History</h1>
              </Col>
            </Row>
            <CardBody>
              <div className="ag-theme-material w-100 my-2 ag-grid-table">
                <div className="d-flex flex-wrap justify-content-between align-items-center">
                  <div className="mb-1">
                    <UncontrolledDropdown className="p-1 ag-dropdown border rounded cursor-pointer">
                      <DropdownToggle tag="div">
                        {currentPageSize} of {Math.ceil(rowData.length / getPageSize) || 1}
                        <ChevronDown className="ml-50" size={15} />
                      </DropdownToggle>
                      <DropdownMenu right>
                        {[20, 50, 100].map((size) => (
                          <DropdownItem
                            tag="div"
                            key={size}
                            onClick={() => {
                              gridApiRef.current.paginationSetPageSize(size);
                              setPaginationPageSize(size);
                              setGetPageSize(size);
                            }}
                          >
                            {size}
                          </DropdownItem>
                        ))}
                      </DropdownMenu>
                    </UncontrolledDropdown>
                  </div>
                  <div className="d-flex flex-wrap justify-content-between mb-1">
                    <div className="table-input mr-1">
                      <Input
                        placeholder="Search..."
                        onChange={(e) => gridApiRef.current.setQuickFilter(e.target.value)}
                      />
                    </div>
                    <div className="export-btn">
                      <Button.Ripple
                        color="danger"
                        onClick={exportToPDF}
                      >
                        Download PDF
                      </Button.Ripple>
                    </div>
                  </div>
                </div>
                <ContextLayout.Consumer>
                  {(context) => (
                    <AgGridReact
                      gridOptions={{}}
                      rowSelection="multiple"
                      defaultColDef={defaultColDef}
                      columnDefs={columnDefs}
                      rowData={rowData}
                      onGridReady={onGridReady}
                      colResizeDefault="shift"
                      animateRows
                      pagination
                      paginationPageSize={paginationPageSize}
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

export default PTCallhistorymanagement;