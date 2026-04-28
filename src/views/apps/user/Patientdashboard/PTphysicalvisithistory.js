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
// // import axiosConfig from "../../../axiosConfig";
// import axios from "axios";
// import { ContextLayout } from "../../../../utility/context/Layout";
// import { AgGridReact } from "ag-grid-react";
// import { Eye, Edit, Trash2, ChevronDown } from "react-feather";
// //import classnames from "classnames";
// import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
// import "../../../../assets/scss/pages/users.scss";
// import { Route } from "react-router-dom";
// import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";

// class PTphysicalvisithistory extends React.Component {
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
//         {
//             headerName: "S.No",
//             valueGetter: "node.rowIndex + 1",
//             field: "node.rowIndex + 1",
//             width: 90,
//             filter: true,
//             // checkboxSelection: true,
//             // headerCheckboxSelectionFilteredOnly: true,
//             // headerCheckboxSelection: true,
//           },

//         //   {
//         //     headerName: "Customer Name",
//         //     field: "customername",
//         //     filter: true,
//         //     width: 180,
//         //     cellRendererFramework: (params) => {
//         //       return (
//         //         <div>
//         //           <span>{params.data?.userid?.fullname}</span>
//         //         </div>
//         //       );
//         //     },
//         //   },

//           {
//             headerName: "Doctor Name",
//             field: "astrologername	",
//             filter: true,
//             width: 180,
//             cellRendererFramework: (params) => {
//               return (
//                 <div className="d-flex align-items-center cursor-pointer">
//                   <span>{params.data?.astroid?.fullname}</span>
//                 </div>
//               );
//             },
//           },
//           {
//             headerName: "Date",
//             field: "time",
//             filter: true,
//             width: 170,
//             cellRendererFramework: (params) => {
//               return (
//                 <div>
//                   <span>{params.data?.DateCreated}</span>
//                 </div>
//               );
//             },
//           },

//           // {
//           //   headerName: "From No",
//           //   field: "from",
//           //   filter: true,
//           //   width: 140,
//           //   cellRendererFramework: (params) => {
//           //     return (
//           //       <div>
//           //         <span>{params.data?.From}</span>
//           //       </div>
//           //     );
//           //   },
//           // },
//           // {
//           //   headerName: "To Number",
//           //   field: "To",
//           //   filter: true,
//           //   width: 140,
//           //   cellRendererFramework: (params) => {
//           //     return (
//           //       <div>
//           //         <span>{params.data?.To}</span>
//           //       </div>
//           //     );
//           //   },
//           // },
//           {
//             headerName: "Address",
//             field: "To",
//             filter: true,
//             width: 120,
//             cellRendererFramework: (params) => {
//               return (
//                 <div>
//                   <span>{params.data?.Duration} Sec</span>
//                 </div>
//               );
//             },
//           },
//           {
//             headerName: "Amount",
//             field: "callamount",
//             filter: true,
//             width: 160,
//             cellRendererFramework: (params) => {
//               return (
//                 <div>
//                   <span>{parseInt(params.data?.userdeductedAmt)}</span>
//                 </div>
//               );
//             },
//           },
//           {
//             headerName: "Status",
//             field: "Status",
//             filter: true,
//             width: 120,
//             cellRendererFramework: (params) => {
//               return (
//                 <div>
//                   {/* <Button size="sm" color="primary"> */}
//                   <span>
//                     <b>{params.data?.Status}</b>
//                   </span>
//                   {/* </Button> */}
//                 </div>
//               );
//             },
//           },


//           {
//             headerName: "Action",
//             field: "sortorder",
//             width: 200,
//             cellRendererFramework: (params) => {
//               return (
//                 <div className="actions cursor-pointer">
//                   {/* <Route
//                     render={({ history }) => (
//                       <Eye
//                         className="mr-50"
//                         size="25px"
//                         color="green"
//                         onClick={() =>
//                           history.push(
//                             `/app/userride/viewUserRide/${params.data._id}`
//                           )
//                         }
//                       />
//                     )}
//                   /> */}
//                   {/* <Route
//                     render={({ history }) => (
//                       <Edit
//                         className="mr-50"
//                         size="25px"
//                         color="blue"
//                         onClick={() => history.push("/app/userride/editUserRide")}
//                       />
//                     )}
//                   /> */}
//                   <Trash2
//                     className="mr-50"
//                     size="25px"
//                     color="red"
//                     onClick={() => {
//                       let selectedData = this.gridApi.getSelectedRows();
//                       this.runthisfunction(params.data?._id);
//                       this.gridApi.updateRowData({ remove: selectedData });
//                     }}
//                   />
//                 </div>
//               );
//             },
//           },
//     ],
//   };
//   async componentDidMount() {
//     let { id } = this.props.match.params;

//     await axios
//       .get(`http://3.108.185.7:4000/user/view_onecust/${id}`)
//       .then((response) => {
//         let rowData = response.data.data;
//         console.log(rowData);
//         this.setState({ rowData });
//       });

//     await axios
//       .get("http://3.108.185.7:4000/admin/allcustomer")
//       .then((response) => {
//         let rowData = response.data.data;
//         console.log(rowData);
//         this.setState({ rowData });
//       });
//   }

//   async runthisfunction(id) {
//     console.log(id);
//     await axios.get(`http://3.108.185.7:4000/admin/delcustomer/${id}`).then(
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
//             breadCrumbTitle="Physical Visit History"
//             breadCrumbParent="Physical Visit List"
//             // breadCrumbActive=" Videocall Report"
//           />

//           <Row className="app-user-list">
//             <Col sm="12"></Col>
//             <Col sm="12">
//               <Card>
//                 <Row className="m-2">
//                   <Col>
//                     <h1 sm="6" className="float-left">
//                      Physical Visit  List
//                     </h1>
//                   </Col>
//                   {/* <Col>
//                   <Route
//                     render={({ history }) => (
//                       <Button
//                         className=" btn btn-success float-right"
//                         onClick={() =>
//                           history.push("/app/astrology/addAstrologer")
//                         }
//                       >
//                         Add
//                       </Button>
//                     )}
//                   />
//                 </Col> */}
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
// export default PTphysicalvisithistory;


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
import axios from "axios";
import axiosConfig from "../../../../axiosConfig";

import { ContextLayout } from "../../../../utility/context/Layout";
import { AgGridReact } from "ag-grid-react";
import { Trash2, ChevronDown } from "react-feather";
import "../../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";
import "../../../../assets/scss/pages/users.scss";
import { Route } from "react-router-dom";
import Breadcrumbs from "../../../../components/@vuexy/breadCrumbs/BreadCrumb";

const PTphysicalvisithistory = (props) => {
  const [rowData, setRowData] = useState([]);
  const [paginationPageSize, setPaginationPageSize] = useState(20);
  const [currenPageSize, setCurrenPageSize] = useState("");
  const [getPageSize, setGetPageSize] = useState("");
  const gridApi = useRef(null);
  const gridColumnApi = useRef(null);

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: "node.rowIndex + 1",
      field: "node.rowIndex + 1",
      width: 90,
      filter: true,
    },
    {
      headerName: "Doctor Name",
      field: "astrologername",
      filter: true,
      width: 180,
      cellRendererFramework: (params) => {
        return <span>{params.data?.doctorName}</span>;
      },
    },
    {
      headerName: "Date",
      field: "time",
      filter: true,
      width: 170,
      cellRendererFramework: (params) => {
        return <span>{params.data?.date}</span>;
      },
    },
    {
      headerName: "Address",
      field: "To",
      filter: true,
      width: 120,
      cellRendererFramework: (params) => {
        return <span>{params.data?.address}</span>;
      },
    },
    {
      headerName: "Amount",
      field: "callamount",
      filter: true,
      width: 160,
      cellRendererFramework: (params) => {
        return <span>{parseInt(params.data?.amount)}</span>;
      },
    },
    // {
    //   headerName: "Status",
    //   field: "Status",
    //   filter: true,
    //   width: 120,
    //   cellRendererFramework: (params) => {
    //     return <span><b>{params.data?.Status}</b></span>;
    //   },
    // },
    {
      headerName: "Action",
      field: "sortorder",
      width: 200,
      cellRendererFramework: (params) => {
        return (
          <div className="actions cursor-pointer">
            <Trash2
              className="mr-50"
              size="25px"
              color="red"
              onClick={() => {
                let selectedData = gridApi.current.getSelectedRows();
                runthisfunction(params.data?._id);
                gridApi.current.updateRowData({ remove: selectedData });
              }}
            />
          </div>
        );
      },
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      const patient = JSON.parse(localStorage.getItem("userData"))

      try {
        const response1 = await axiosConfig.get(`/patientPanel-physicalVistHistory/viewbyid/${patient._id}`);
        setRowData(response1.data);

        const response2 = await axiosConfig.get("/patientPanel-physicalVistHistory/view");
        setRowData(response2.data.visit);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [props.match.params]);

  const runthisfunction = async (id) => {
    try {
      await axiosConfig.delete(`/patientPanel-physicalVistHistory/remove/${id}`);
    } catch (error) {
      console.error(error);
    }
  };

  const onGridReady = (params) => {
    gridApi.current = params.api;
    gridColumnApi.current = params.columnApi;
    setCurrenPageSize(gridApi.current.paginationGetCurrentPage() + 1);
    setGetPageSize(gridApi.current.paginationGetPageSize());
  };

  const updateSearchQuery = (val) => {
    gridApi.current.setQuickFilter(val);
  };

  const filterSize = (val) => {
    if (gridApi.current) {
      gridApi.current.paginationSetPageSize(Number(val));
      setCurrenPageSize(val);
      setGetPageSize(val);
    }
  };

  return (
    <div>
      <Breadcrumbs
        breadCrumbTitle="Physical Visit History"
        breadCrumbParent="Physical Visit List"
      />

      <Row className="app-user-list">
        <Col sm="12"></Col>
        <Col sm="12">
          <Card>
            <Row className="m-2">
              <Col>
                <h1 sm="6" className="float-left">Physical Visit List</h1>
              </Col>
            </Row>
            <CardBody>
              {rowData && rowData.length > 0 && (
                <div className="ag-theme-material w-100 my-2 ag-grid-table">
                  <div className="d-flex flex-wrap justify-content-between align-items-center">
                    <div className="mb-1">
                      <UncontrolledDropdown className="p-1 ag-dropdown">
                        <DropdownToggle tag="div">
                          {currenPageSize * getPageSize - (getPageSize - 1)} - 
                          {rowData.length - currenPageSize * getPageSize > 0
                            ? currenPageSize * getPageSize
                            : rowData.length} of {rowData.length}
                          <ChevronDown className="ml-50" size={15} />
                        </DropdownToggle>
                        <DropdownMenu right>
                          <DropdownItem tag="div" onClick={() => filterSize(20)}>
                            20
                          </DropdownItem>
                          <DropdownItem tag="div" onClick={() => filterSize(50)}>
                            50
                          </DropdownItem>
                          <DropdownItem tag="div" onClick={() => filterSize(100)}>
                            100
                          </DropdownItem>
                          <DropdownItem tag="div" onClick={() => filterSize(134)}>
                            134
                          </DropdownItem>
                        </DropdownMenu>
                      </UncontrolledDropdown>
                    </div>
                    <div className="d-flex flex-wrap justify-content-between mb-1">
                      <div className="table-input mr-1">
                        <Input
                          placeholder="search..."
                          onChange={(e) => updateSearchQuery(e.target.value)}
                          value={rowData.value}
                        />
                      </div>
                      <div className="export-btn">
                        <Button.Ripple
                          color="primary"
                          onClick={() => gridApi.current.exportDataAsCsv()}
                        >
                          Export as CSV
                        </Button.Ripple>
                      </div>
                    </div>
                  </div>
                  <ContextLayout.Consumer>
                    {(context) => (
                      <AgGridReact
                        gridOptions={{}}
                        rowSelection="multiple"
                        defaultColDef={{
                          sortable: true,
                          editable: true,
                          resizable: true,
                          suppressMenu: true,
                        }}
                        columnDefs={columnDefs}
                        rowData={rowData}
                        onGridReady={onGridReady}
                        colResizeDefault={"shift"}
                        animateRows={true}
                        floatingFilter={false}
                        pagination={true}
                        paginationPageSize={paginationPageSize}
                        pivotPanelShow="always"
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
};

export default PTphysicalvisithistory;
