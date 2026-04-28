// // // // // // // // // import React, { useState, useEffect } from "react";
// // // // // // // // // import {
// // // // // // // // //   Card,
// // // // // // // // //   CardBody,
// // // // // // // // //   Table,
// // // // // // // // //   Badge,
// // // // // // // // //   Spinner,
// // // // // // // // //   Row,
// // // // // // // // //   Col,
// // // // // // // // //   Container
// // // // // // // // // } from "reactstrap";
// // // // // // // // // import axiosConfig from "../../../../axiosConfig";

// // // // // // // // // const PTtickethistory = () => {
// // // // // // // // //   const [ticketList, setTicketList] = useState([]);
// // // // // // // // //   const [loading, setLoading] = useState(false);

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     console.log("🔹 Component Mounted → Fetching Patient Tickets");

// // // // // // // // //     // Get patientId from localStorage
// // // // // // // // //     const patientId = localStorage.getItem("userId");
// // // // // // // // //     if (patientId) {
// // // // // // // // //       console.log("👤 Patient ID Found:", patientId);
// // // // // // // // //       fetchPatientTickets(patientId);
// // // // // // // // //     } else {
// // // // // // // // //       console.warn("⚠️ Patient ID NOT found! Check if user is logged in.");
// // // // // // // // //     }
// // // // // // // // //   }, []);

// // // // // // // // //   // 🔥 GET Patient Tickets by Patient ID
// // // // // // // // //   const fetchPatientTickets = async (patientId) => {
// // // // // // // // //     setLoading(true);
// // // // // // // // //     console.log("⏳ Loading started...");

// // // // // // // // //     const url = `/patient-ticket/ticket-get-by-patient/${patientId}`;
// // // // // // // // //     console.log("📤 API Request URL:", url);

// // // // // // // // //     try {
// // // // // // // // //       const response = await axiosConfig.get(url);

// // // // // // // // //       console.log("📥 Full API Response:", response);
// // // // // // // // //       console.log("📥 Response Data:", response.data);

// // // // // // // // //       // Handle different API response structures
// // // // // // // // //       const data = response?.data?.data || response?.data || [];
// // // // // // // // //       console.log("✅ Extracted Ticket List:", data);
// // // // // // // // //       console.log("📊 Total Tickets Count:", data.length);

// // // // // // // // //       setTicketList(data);

// // // // // // // // //       // Print each ticket individually
// // // // // // // // //       data.forEach((ticket, index) => {
// // // // // // // // //         console.log(`🧾 Ticket Row ${index + 1}:`, ticket);
// // // // // // // // //       });
// // // // // // // // //     } catch (error) {
// // // // // // // // //       console.error("❌ API Error:", error.response || error.message);
// // // // // // // // //     } finally {
// // // // // // // // //       setLoading(false);
// // // // // // // // //       console.log("⏹ Loading Finished");
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // Priority-based Badge Color
// // // // // // // // //   const getPriorityColor = (priority) => {
// // // // // // // // //     const color = priority === "High" ? "danger" : "info";
// // // // // // // // //     console.log(`🎨 Priority: ${priority}, Badge Color: ${color}`);
// // // // // // // // //     return color;
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <Container fluid className="mt-4">
// // // // // // // // //       <Row className="mb-3">
// // // // // // // // //         <Col>
// // // // // // // // //           <h3 className="text-primary border-bottom pb-2">
// // // // // // // // //             My Ticket History
// // // // // // // // //           </h3>
// // // // // // // // //         </Col>
// // // // // // // // //       </Row>

// // // // // // // // //       <Card>
// // // // // // // // //         <CardBody>
// // // // // // // // //           <div className="table-responsive">
// // // // // // // // //             <Table hover striped className="text-center">
// // // // // // // // //               <thead className="table-light">
// // // // // // // // //                 <tr>
// // // // // // // // //                   <th>#</th>
// // // // // // // // //                   <th>Order ID</th>
// // // // // // // // //                   <th>Category</th>
// // // // // // // // //                   <th>Related To</th>
// // // // // // // // //                   <th>Priority</th>
// // // // // // // // //                   <th>Status</th>
// // // // // // // // //                   <th>Created Date</th>
// // // // // // // // //                 </tr>
// // // // // // // // //               </thead>
// // // // // // // // //               <tbody>
// // // // // // // // //                 {loading ? (
// // // // // // // // //                   <tr>
// // // // // // // // //                     <td colSpan="7">
// // // // // // // // //                       <Spinner color="primary" size="sm" /> Fetching data...
// // // // // // // // //                     </td>
// // // // // // // // //                   </tr>
// // // // // // // // //                 ) : ticketList.length > 0 ? (
// // // // // // // // //                   ticketList.map((ticket, index) => {
// // // // // // // // //                     console.log(`📝 Rendering Row ${index + 1}:`, ticket);

// // // // // // // // //                     return (
// // // // // // // // //                       <tr key={ticket._id || index}>
// // // // // // // // //                         <td>{index + 1}</td>
// // // // // // // // //                         <td className="text-primary fw-bold">
// // // // // // // // //                           {ticket.orderId || "N/A"}
// // // // // // // // //                         </td>
// // // // // // // // //                         <td>
// // // // // // // // //                           {ticket.ticketCategory?.ticketCategory || "General"}
// // // // // // // // //                         </td>
// // // // // // // // //                         <td>{ticket.ticketRelated || "N/A"}</td>
// // // // // // // // //                         <td>
// // // // // // // // //                           <Badge color={getPriorityColor(ticket.priority)} pill>
// // // // // // // // //                             {ticket.priority || "Normal"}
// // // // // // // // //                           </Badge>
// // // // // // // // //                         </td>
// // // // // // // // //                         <td>
// // // // // // // // //                           <Badge color={getPriorityColor(ticket.priority)} pill>
// // // // // // // // //                             {ticket.status || "N/A"}
// // // // // // // // //                           </Badge>
// // // // // // // // //                         </td>
// // // // // // // // //                         <td>
// // // // // // // // //                           {ticket.createdAt
// // // // // // // // //                             ? new Date(ticket.createdAt).toLocaleDateString()
// // // // // // // // //                             : "N/A"}
// // // // // // // // //                         </td>
// // // // // // // // //                       </tr>
// // // // // // // // //                     );
// // // // // // // // //                   })
// // // // // // // // //                 ) : (
// // // // // // // // //                   <tr>
// // // // // // // // //                     <td colSpan="7" className="text-muted p-4">
// // // // // // // // //                       No ticket history found.
// // // // // // // // //                     </td>
// // // // // // // // //                   </tr>
// // // // // // // // //                 )}
// // // // // // // // //               </tbody>
// // // // // // // // //             </Table>
// // // // // // // // //           </div>
// // // // // // // // //         </CardBody>
// // // // // // // // //       </Card>
// // // // // // // // //     </Container>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default PTtickethistory;

// // // // // // // // import React, { useState, useEffect } from "react";
// // // // // // // // import {
// // // // // // // //   Card,
// // // // // // // //   CardBody,
// // // // // // // //   Table,
// // // // // // // //   Badge,
// // // // // // // //   Spinner,
// // // // // // // //   Row,
// // // // // // // //   Col,
// // // // // // // //   Container
// // // // // // // // } from "reactstrap";
// // // // // // // // import axiosConfig from "../../../../axiosConfig";

// // // // // // // // const PTtickethistory = () => {
// // // // // // // //   const [ticketList, setTicketList] = useState([]);
// // // // // // // //   const [loading, setLoading] = useState(false);

// // // // // // // //   useEffect(() => {
// // // // // // // //     console.log("🔹 Component Mounted → Fetching Patient Tickets");

// // // // // // // //     // ✅ Get patientId from userData in localStorage
// // // // // // // //     const userDataString = localStorage.getItem("userData");
// // // // // // // //     let patientId = null;

// // // // // // // //     if (userDataString) {
// // // // // // // //       const userData = JSON.parse(userDataString);
// // // // // // // //       patientId = userData._id;
// // // // // // // //       console.log("👤 Patient ID Found from userData:", patientId);
// // // // // // // //     }

// // // // // // // //     if (patientId) {
// // // // // // // //       fetchPatientTickets(patientId);
// // // // // // // //     } else {
// // // // // // // //       console.warn("⚠️ Patient ID NOT found! Check if user is logged in.");
// // // // // // // //     }
// // // // // // // //   }, []);

// // // // // // // //   // 🔥 GET Patient Tickets by Patient ID
// // // // // // // //   const fetchPatientTickets = async (patientId) => {
// // // // // // // //     setLoading(true);
// // // // // // // //     console.log("⏳ Loading started...");

// // // // // // // //     const url = `/patient-ticket/ticket-get-by-patient/${patientId}`;
// // // // // // // //     console.log("📤 API Request URL:", url);

// // // // // // // //     try {
// // // // // // // //       // ✅ Include auth header if needed
// // // // // // // //       const response = await axiosConfig.get(url, {
// // // // // // // //         headers: {
// // // // // // // //           Authorization: `Bearer ${localStorage.getItem("ad-token")}`,
// // // // // // // //         },
// // // // // // // //       });

// // // // // // // //       console.log("📥 Full API Response:", response);
// // // // // // // //       console.log("📥 Response Data:", response.data);

// // // // // // // //       // Extract tickets
// // // // // // // //       const data = response?.data?.data || response?.data || [];
// // // // // // // //       console.log("✅ Extracted Ticket List:", data);
// // // // // // // //       console.log("📊 Total Tickets Count:", data.length);

// // // // // // // //       setTicketList(data);

// // // // // // // //       // Print each ticket row
// // // // // // // //       data.forEach((ticket, index) => {
// // // // // // // //         console.log(`🧾 Ticket Row ${index + 1}:`, ticket);
// // // // // // // //       });
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error("❌ API Error:", error.response || error.message);
// // // // // // // //     } finally {
// // // // // // // //       setLoading(false);
// // // // // // // //       console.log("⏹ Loading Finished");
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   // Priority badge color
// // // // // // // //   const getPriorityColor = (priority) => {
// // // // // // // //     const color = priority === "High" ? "danger" : "info";
// // // // // // // //     console.log(`🎨 Priority: ${priority}, Badge Color: ${color}`);
// // // // // // // //     return color;
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <Container fluid className="mt-4">
// // // // // // // //       <Row className="mb-3">
// // // // // // // //         <Col>
// // // // // // // //           <h3 className="text-primary border-bottom pb-2">My Ticket History</h3>
// // // // // // // //         </Col>
// // // // // // // //       </Row>

// // // // // // // //       <Card>
// // // // // // // //         <CardBody>
// // // // // // // //           <div className="table-responsive">
// // // // // // // //             <Table hover striped className="text-center">
// // // // // // // //               <thead className="table-light">
// // // // // // // //                 <tr>
// // // // // // // //                   <th>#</th>
// // // // // // // //                   <th>Order ID</th>
// // // // // // // //                   <th>Category</th>
// // // // // // // //                   <th>Related To</th>
// // // // // // // //                   <th>Priority</th>
// // // // // // // //                   <th>Status</th>
// // // // // // // //                   <th>Created Date</th>
// // // // // // // //                 </tr>
// // // // // // // //               </thead>
// // // // // // // //               <tbody>
// // // // // // // //                 {loading ? (
// // // // // // // //                   <tr>
// // // // // // // //                     <td colSpan="7">
// // // // // // // //                       <Spinner color="primary" size="sm" /> Fetching data...
// // // // // // // //                     </td>
// // // // // // // //                   </tr>
// // // // // // // //                 ) : ticketList.length > 0 ? (
// // // // // // // //                   ticketList.map((ticket, index) => (
// // // // // // // //                     <tr key={ticket._id || index}>
// // // // // // // //                       <td>{index + 1}</td>
// // // // // // // //                       <td className="text-primary fw-bold">
// // // // // // // //                         {ticket.orderId || "N/A"}
// // // // // // // //                       </td>
// // // // // // // //                       <td>{ticket.ticketCategory?.ticketCategory || "General"}</td>
// // // // // // // //                       <td>{ticket.ticketRelated || "N/A"}</td>
// // // // // // // //                       <td>
// // // // // // // //                         <Badge color={getPriorityColor(ticket.priority)} pill>
// // // // // // // //                           {ticket.priority || "Normal"}
// // // // // // // //                         </Badge>
// // // // // // // //                       </td>
// // // // // // // //                       <td>
// // // // // // // //                         <Badge color={getPriorityColor(ticket.priority)} pill>
// // // // // // // //                           {ticket.status || "N/A"}
// // // // // // // //                         </Badge>
// // // // // // // //                       </td>
// // // // // // // //                       <td>
// // // // // // // //                         {ticket.createdAt
// // // // // // // //                           ? new Date(ticket.createdAt).toLocaleDateString()
// // // // // // // //                           : "N/A"}
// // // // // // // //                       </td>
// // // // // // // //                     </tr>
// // // // // // // //                   ))
// // // // // // // //                 ) : (
// // // // // // // //                   <tr>
// // // // // // // //                     <td colSpan="7" className="text-muted p-4">
// // // // // // // //                       No ticket history found.
// // // // // // // //                     </td>
// // // // // // // //                   </tr>
// // // // // // // //                 )}
// // // // // // // //               </tbody>
// // // // // // // //             </Table>
// // // // // // // //           </div>
// // // // // // // //         </CardBody>
// // // // // // // //       </Card>
// // // // // // // //     </Container>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default PTtickethistory;

// // // // // // // import React, { useState, useEffect } from "react";
// // // // // // // import {
// // // // // // //   Card,
// // // // // // //   CardBody,
// // // // // // //   Table,
// // // // // // //   Spinner,
// // // // // // //   Row,
// // // // // // //   Col,
// // // // // // //   Container,
// // // // // // //   Button
// // // // // // // } from "reactstrap";
// // // // // // // import axiosConfig from "../../../../axiosConfig";

// // // // // // // const PTtickethistory = () => {
// // // // // // //   const [ticketList, setTicketList] = useState([]);
// // // // // // //   const [loading, setLoading] = useState(false);

// // // // // // //   useEffect(() => {
// // // // // // //     const userDataString = localStorage.getItem("userData");
// // // // // // //     if (userDataString) {
// // // // // // //       const userData = JSON.parse(userDataString);
// // // // // // //       if (userData._id) fetchPatientTickets(userData._id);
// // // // // // //     }
// // // // // // //   }, []);

// // // // // // //   const fetchPatientTickets = async (patientId) => {
// // // // // // //     setLoading(true);
// // // // // // //     console.log("-----------------------------------------");
// // // // // // //     console.log("🚀 Fetching Tickets for Patient ID:", patientId);

// // // // // // //     try {
// // // // // // //       const response = await axiosConfig.get(`/patient-ticket/ticket-get-by-patient/${patientId}`, {
// // // // // // //         headers: { Authorization: `Bearer ${localStorage.getItem("ad-token")}` }
// // // // // // //       });

// // // // // // //       // 🔥 Console mein pura response dikhane ke liye
// // // // // // //       console.log("📥 Full API Response:", response);

// // // // // // //       const data = response?.data?.data || response?.data || [];

// // // // // // //       // ✅ Console mein table format mein data
// // // // // // //       console.group("📊 Ticket List (Table View)");
// // // // // // //       console.table(data);
// // // // // // //       console.groupEnd();

// // // // // // //       // ✅ Har ek row ko alag se console mein dikhane ke liye
// // // // // // //       data.forEach((ticket, index) => {
// // // // // // //         console.log(`🧾 Row ${index + 1}:`, ticket);
// // // // // // //       });

// // // // // // //       setTicketList(data);
// // // // // // //     } catch (error) {
// // // // // // //       console.error("❌ API Error Details:", error.response || error.message);
// // // // // // //     } finally {
// // // // // // //       setLoading(false);
// // // // // // //       console.log("⏹ Loading Finished");
// // // // // // //       console.log("-----------------------------------------");
// // // // // // //     }
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <Container fluid className="mt-4">
// // // // // // //       <Row className="mb-3">
// // // // // // //         <Col>
// // // // // // //           <h3 className="text-dark border-bottom pb-2 font-weight-bold">
// // // // // // //             My Ticket History
// // // // // // //           </h3>
// // // // // // //         </Col>
// // // // // // //       </Row>

// // // // // // //       <Card className="border-0 shadow-sm">
// // // // // // //         <CardBody className="p-0">
// // // // // // //           <div className="table-responsive">
// // // // // // //             <Table hover className="text-center align-middle m-0 text-dark">
// // // // // // //               <thead className="bg-white border-bottom">
// // // // // // //                 <tr className="text-dark">
// // // // // // //                   <th className="py-3 font-weight-bold">#</th>
// // // // // // //                   <th className="py-3 font-weight-bold">Ticket ID</th>
// // // // // // //                   <th className="py-3 font-weight-bold">Date</th>
// // // // // // //                   <th className="py-3 font-weight-bold text-left">Description</th>
// // // // // // //                   <th className="py-3 font-weight-bold">Priority</th>
// // // // // // //                   <th className="py-3 font-weight-bold">Status</th>
// // // // // // //                   <th className="py-3 font-weight-bold">Action</th>
// // // // // // //                 </tr>
// // // // // // //               </thead>
// // // // // // //               <tbody className="text-dark">
// // // // // // //                 {loading ? (
// // // // // // //                   <tr>
// // // // // // //                     <td colSpan="7" className="py-5">
// // // // // // //                       <Spinner size="sm" color="dark" /> <span className="text-dark ml-2">Fetching data...</span>
// // // // // // //                     </td>
// // // // // // //                   </tr>
// // // // // // //                 ) : ticketList.length > 0 ? (
// // // // // // //                   ticketList.map((ticket, index) => (
// // // // // // //                     <tr key={ticket._id} className="text-dark border-bottom">
// // // // // // //                       <td>{index + 1}</td>
// // // // // // //                       <td className="font-weight-bold">
// // // // // // //                         {ticket._id ? ticket._id.substring(ticket._id.length - 8).toUpperCase() : "N/A"}
// // // // // // //                       </td>
// // // // // // //                       <td>
// // // // // // //                         {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString("en-GB") : "N/A"}
// // // // // // //                       </td>
// // // // // // //                       <td className="text-left">
// // // // // // //                         <div className="font-weight-bold text-dark">{ticket.description || "No Description"}</div>
// // // // // // //                         {ticket.orderId && <small className="text-muted d-block font-weight-bold">Order: {ticket.orderId}</small>}
// // // // // // //                       </td>
// // // // // // //                       <td>{ticket.priority || "Normal"}</td>
// // // // // // //                       <td>{ticket.status || "Open"}</td>
// // // // // // //                       <td>
// // // // // // //                         <Button color="link" className="p-0 text-dark font-weight-bold border-bottom" style={{ textDecoration: 'none' }}>
// // // // // // //                           View
// // // // // // //                         </Button>
// // // // // // //                       </td>
// // // // // // //                     </tr>
// // // // // // //                   ))
// // // // // // //                 ) : (
// // // // // // //                   <tr>
// // // // // // //                     <td colSpan="7" className="py-5 text-dark font-weight-bold">
// // // // // // //                       No ticket history found.
// // // // // // //                     </td>
// // // // // // //                   </tr>
// // // // // // //                 )}
// // // // // // //               </tbody>
// // // // // // //             </Table>
// // // // // // //           </div>
// // // // // // //         </CardBody>
// // // // // // //       </Card>
// // // // // // //     </Container>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default PTtickethistory;

// // // // // // import React, { useState, useEffect } from "react";
// // // // // // import {
// // // // // //   Card,
// // // // // //   CardBody,
// // // // // //   Table,
// // // // // //   Spinner,
// // // // // //   Row,
// // // // // //   Col,
// // // // // //   Container,
// // // // // //   Button,
// // // // // //   Modal,
// // // // // //   ModalHeader,
// // // // // //   ModalBody,
// // // // // //   ModalFooter
// // // // // // } from "reactstrap";
// // // // // // import axiosConfig from "../../../../axiosConfig";

// // // // // // const PTtickethistory = () => {
// // // // // //   const [ticketList, setTicketList] = useState([]);
// // // // // //   const [loading, setLoading] = useState(false);

// // // // // //   // Popup ke liye states
// // // // // //   const [modal, setModal] = useState(false);
// // // // // //   const [selectedTicket, setSelectedTicket] = useState(null);

// // // // // //   useEffect(() => {
// // // // // //     const userDataString = localStorage.getItem("userData");
// // // // // //     if (userDataString) {
// // // // // //       const userData = JSON.parse(userDataString);
// // // // // //       if (userData._id) fetchPatientTickets(userData._id);
// // // // // //     }
// // // // // //   }, []);

// // // // // //   const fetchPatientTickets = async (patientId) => {
// // // // // //     setLoading(true);
// // // // // //     try {
// // // // // //       const response = await axiosConfig.get(`/patient-ticket/ticket-get-by-patient/${patientId}`);
// // // // // //       const data = response?.data?.data || response?.data || [];
// // // // // //       setTicketList(data);
// // // // // //     } catch (error) {
// // // // // //       console.error("❌ API Error:", error);
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   // Popup kholne aur band karne ka function
// // // // // //   const toggleModal = (ticket = null) => {
// // // // // //     setSelectedTicket(ticket);
// // // // // //     setModal(!modal);
// // // // // //   };

// // // // // //   return (
// // // // // //     <Container fluid className="mt-4 text-dark">
// // // // // //       <Row className="mb-3">
// // // // // //         <Col>
// // // // // //           <h3 className="text-dark border-bottom pb-2 font-weight-bold">
// // // // // //             My Ticket History
// // // // // //           </h3>
// // // // // //         </Col>
// // // // // //       </Row>

// // // // // //       <Card className="border-0 shadow-sm">
// // // // // //         <CardBody className="p-0">
// // // // // //           <div className="table-responsive">
// // // // // //             <Table hover className="text-center align-middle m-0 text-dark">
// // // // // //               <thead className="bg-white border-bottom">
// // // // // //                 <tr className="text-dark">
// // // // // //                   <th className="py-3 font-weight-bold">#</th>
// // // // // //                   <th className="py-3 font-weight-bold">Ticket ID</th>
// // // // // //                   <th className="py-3 font-weight-bold">Description</th>
// // // // // //                   <th className="py-3 font-weight-bold">Status</th>
// // // // // //                   <th className="py-3 font-weight-bold">Action</th>
// // // // // //                 </tr>
// // // // // //               </thead>
// // // // // //               <tbody>
// // // // // //                 {loading ? (
// // // // // //                   <tr><td colSpan="5" className="py-5 text-center"><Spinner size="sm" color="dark" /></td></tr>
// // // // // //                 ) : ticketList.map((ticket, index) => (
// // // // // //                   <tr key={ticket._id} className="border-bottom">
// // // // // //                     <td>{index + 1}</td>
// // // // // //                     <td className="font-weight-bold">{ticket._id?.substring(ticket._id.length - 8).toUpperCase()}</td>
// // // // // //                     <td className="text-truncate" style={{ maxWidth: '200px' }}>{ticket.description}</td>
// // // // // //                     <td>{ticket.status}</td>
// // // // // //                     <td>
// // // // // //                       <Button color="link" className="text-dark font-weight-bold p-0 border-bottom" onClick={() => toggleModal(ticket)}>
// // // // // //                         View
// // // // // //                       </Button>
// // // // // //                     </td>
// // // // // //                   </tr>
// // // // // //                 ))}
// // // // // //               </tbody>
// // // // // //             </Table>
// // // // // //           </div>
// // // // // //         </CardBody>
// // // // // //       </Card>

// // // // // //       {/* ----------------- POPUP (MODAL) SECTION ----------------- */}
// // // // // //       <Modal isOpen={modal} toggle={() => toggleModal()} size="lg" centered>
// // // // // //         <ModalHeader toggle={() => toggleModal()} className="text-dark font-weight-bold">
// // // // // //           Ticket Full Details
// // // // // //         </ModalHeader>
// // // // // //         <ModalBody className="text-dark">
// // // // // //           {selectedTicket && (
// // // // // //             <div className="p-2">
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Ticket ID:</Col>
// // // // // //                 <Col sm="8">{selectedTicket._id}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Order ID:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.orderId || "N/A"}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Date Created:</Col>
// // // // // //                 <Col sm="8">{new Date(selectedTicket.createdAt).toLocaleString()}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Patient Name:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.patientId?.fullname}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Patient Email:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.patientId?.email}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Description:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.description}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Priority:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.priority}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Status:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.status}</Col>
// // // // // //               </Row>
// // // // // //               {selectedTicket.image && (
// // // // // //                 <Row className="mb-3">
// // // // // //                   <Col sm="4" className="font-weight-bold">Attachment:</Col>
// // // // // //                   <Col sm="8">
// // // // // //                     <a href={`https://node.rxchartsquare.com/${selectedTicket.image}`} target="_blank" rel="noreferrer" className="text-dark font-weight-bold border-bottom">
// // // // // //                       View Uploaded File
// // // // // //                     </a>
// // // // // //                   </Col>
// // // // // //                 </Row>
// // // // // //               )}
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </ModalBody>
// // // // // //         <ModalFooter>
// // // // // //           <Button color="dark" onClick={() => toggleModal()}>Close</Button>
// // // // // //         </ModalFooter>
// // // // // //       </Modal>
// // // // // //     </Container>
// // // // // //   );
// // // // // // };

// // // // // // export default PTtickethistory;

// // // // // // import React, { useState, useEffect } from "react";
// // // // // // import {
// // // // // //   Card,
// // // // // //   CardBody,
// // // // // //   Table,
// // // // // //   Spinner,
// // // // // //   Row,
// // // // // //   Col,
// // // // // //   Container,
// // // // // //   Button,
// // // // // //   Modal,
// // // // // //   ModalHeader,
// // // // // //   ModalBody,
// // // // // //   ModalFooter
// // // // // // } from "reactstrap";
// // // // // // import axiosConfig from "../../../../axiosConfig";

// // // // // // const PTtickethistory = () => {
// // // // // //   const [ticketList, setTicketList] = useState([]);
// // // // // //   const [loading, setLoading] = useState(false);

// // // // // //   // Popup States
// // // // // //   const [modal, setModal] = useState(false);
// // // // // //   const [selectedTicket, setSelectedTicket] = useState(null);

// // // // // //   useEffect(() => {
// // // // // //     const userDataString = localStorage.getItem("userData");
// // // // // //     if (userDataString) {
// // // // // //       const userData = JSON.parse(userDataString);
// // // // // //       if (userData._id) fetchPatientTickets(userData._id);
// // // // // //     }
// // // // // //   }, []);

// // // // // //   const fetchPatientTickets = async (patientId) => {
// // // // // //     setLoading(true);
// // // // // //     try {
// // // // // //       const response = await axiosConfig.get(`/patient-ticket/ticket-get-by-patient/${patientId}`, {
// // // // // //         headers: { Authorization: `Bearer ${localStorage.getItem("ad-token")}` }
// // // // // //       });
// // // // // //       const data = response?.data?.data || response?.data || [];
// // // // // //       setTicketList(data);

// // // // // //       // Response console me check karne ke liye
// // // // // //       console.log("📥 API Response Received:");
// // // // // //       console.table(data);
// // // // // //     } catch (error) {
// // // // // //       console.error("❌ API Error:", error);
// // // // // //     } finally {
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const toggleModal = (ticket = null) => {
// // // // // //     setSelectedTicket(ticket);
// // // // // //     setModal(!modal);
// // // // // //   };

// // // // // //   return (
// // // // // //     <Container fluid className="mt-4 text-dark">
// // // // // //       {/* Page Header */}
// // // // // //       <Row className="mb-3">
// // // // // //         <Col>
// // // // // //           <h3 className="text-dark border-bottom pb-2 font-weight-bold">
// // // // // //             My Ticket History
// // // // // //           </h3>
// // // // // //         </Col>
// // // // // //       </Row>

// // // // // //       <Card className="border-0 shadow-sm">
// // // // // //         <CardBody className="p-0">
// // // // // //           <div className="table-responsive">
// // // // // //             <Table hover className="text-center align-middle m-0 text-dark">
// // // // // //               <thead className="bg-white border-bottom">
// // // // // //                 <tr className="text-dark">
// // // // // //                   <th className="py-3 font-weight-bold">#</th>
// // // // // //                   <th className="py-3 font-weight-bold">Ticket ID</th>
// // // // // //                   <th className="py-3 font-weight-bold">Date</th>
// // // // // //                   <th className="py-3 font-weight-bold text-left">Description</th>
// // // // // //                   <th className="py-3 font-weight-bold">Priority</th>
// // // // // //                   <th className="py-3 font-weight-bold">Status</th>
// // // // // //                   <th className="py-3 font-weight-bold">Action</th>
// // // // // //                 </tr>
// // // // // //               </thead>
// // // // // //               <tbody className="text-dark">
// // // // // //                 {loading ? (
// // // // // //                   <tr>
// // // // // //                     <td colSpan="7" className="py-5 text-center">
// // // // // //                       <Spinner size="sm" color="dark" /> <span className="ml-2">Loading Tickets...</span>
// // // // // //                     </td>
// // // // // //                   </tr>
// // // // // //                 ) : ticketList.length > 0 ? (
// // // // // //                   ticketList.map((ticket, index) => (
// // // // // //                     <tr key={ticket._id} className="border-bottom">
// // // // // //                       <td>{index + 1}</td>
// // // // // //                       <td className="font-weight-bold">
// // // // // //                         {ticket._id?.substring(ticket._id.length - 8).toUpperCase()}
// // // // // //                       </td>
// // // // // //                       <td>
// // // // // //                         {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString("en-GB") : "N/A"}
// // // // // //                       </td>
// // // // // //                       <td className="text-left text-truncate" style={{ maxWidth: '250px' }}>
// // // // // //                         {ticket.description || "No Description"}
// // // // // //                       </td>
// // // // // //                       <td>{ticket.priority || "Normal"}</td>
// // // // // //                       <td>{ticket.status || "Open"}</td>
// // // // // //                       <td>
// // // // // //                         <Button
// // // // // //                           color="link"
// // // // // //                           className="text-dark font-weight-bold p-0 border-bottom"
// // // // // //                           style={{ textDecoration: 'none' }}
// // // // // //                           onClick={() => toggleModal(ticket)}
// // // // // //                         >
// // // // // //                           View
// // // // // //                         </Button>
// // // // // //                       </td>
// // // // // //                     </tr>
// // // // // //                   ))
// // // // // //                 ) : (
// // // // // //                   <tr>
// // // // // //                     <td colSpan="7" className="py-5 text-center font-weight-bold">No history found.</td>
// // // // // //                   </tr>
// // // // // //                 )}
// // // // // //               </tbody>
// // // // // //             </Table>
// // // // // //           </div>
// // // // // //         </CardBody>
// // // // // //       </Card>

// // // // // //       {/* ----------------- VIEW DATA POPUP (MODAL) ----------------- */}
// // // // // //       <Modal isOpen={modal} toggle={() => toggleModal()} size="lg" centered>
// // // // // //         <ModalHeader toggle={() => toggleModal()} className="text-dark font-weight-bold">
// // // // // //           Ticket Details
// // // // // //         </ModalHeader>
// // // // // //         <ModalBody className="text-dark">
// // // // // //           {selectedTicket && (
// // // // // //             <div className="p-2">
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Full Ticket ID:</Col>
// // // // // //                 <Col sm="8">{selectedTicket._id}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Order ID:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.orderId || "N/A"}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Patient Name:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.patientId?.fullname || "N/A"}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Patient Email:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.patientId?.email || "N/A"}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Description:</Col>
// // // // // //                 <Col sm="8" style={{ whiteSpace: 'pre-wrap' }}>{selectedTicket.description}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Priority:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.priority}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // // //                 <Col sm="4" className="font-weight-bold">Status:</Col>
// // // // // //                 <Col sm="8">{selectedTicket.status}</Col>
// // // // // //               </Row>
// // // // // //               <Row className="mb-3">
// // // // // //                 <Col sm="4" className="font-weight-bold">Created At:</Col>
// // // // // //                 <Col sm="8">{new Date(selectedTicket.createdAt).toLocaleString()}</Col>
// // // // // //               </Row>
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </ModalBody>
// // // // // //         <ModalFooter>
// // // // // //           <Button color="dark" onClick={() => toggleModal()}>Close</Button>
// // // // // //         </ModalFooter>
// // // // // //       </Modal>
// // // // // //     </Container>
// // // // // //   );
// // // // // // };

// // // // // // export default PTtickethistory;

// // // // // import React, { useState, useEffect } from "react";
// // // // // import {
// // // // //   Card,
// // // // //   CardBody,
// // // // //   Table,
// // // // //   Spinner,
// // // // //   Row,
// // // // //   Col,
// // // // //   Container,
// // // // //   Button,
// // // // //   Modal,
// // // // //   ModalHeader,
// // // // //   ModalBody,
// // // // //   ModalFooter,
// // // // //   Form,
// // // // //   FormGroup,
// // // // //   Label,
// // // // //   Input,
// // // // // } from "reactstrap";
// // // // // import { Eye, Edit, Trash2, Plus } from "react-feather";
// // // // // import axiosConfig from "../../../../axiosConfig";
// // // // // import swal from "sweetalert";

// // // // // const PTtickethistory = () => {
// // // // //   const [ticketList, setTicketList] = useState([]);
// // // // //   const [loading, setLoading] = useState(false);

// // // // //   // Popup States
// // // // //   const [viewModal, setViewModal] = useState(false);
// // // // //   const [selectedTicket, setSelectedTicket] = useState(null);

// // // // //   const [createModal, setCreateModal] = useState(false);
// // // // //   const [newTicket, setNewTicket] = useState({
// // // // //     orderId: "",
// // // // //     dateOfOrder: "",
// // // // //     concernName: "",
// // // // //     description: "",
// // // // //     priority: "Low",
// // // // //     status: "Open",
// // // // //   });

// // // // //   useEffect(() => {
// // // // //     const userDataString = localStorage.getItem("userData");
// // // // //     if (userDataString) {
// // // // //       const userData = JSON.parse(userDataString);
// // // // //       if (userData._id) fetchPatientTickets(userData._id);
// // // // //     }
// // // // //   }, []);

// // // // //   const fetchPatientTickets = async (patientId) => {
// // // // //     setLoading(true);
// // // // //     try {
// // // // //       const response = await axiosConfig.get(
// // // // //         `/patient-ticket/ticket-get-by-patient/${patientId}`,
// // // // //         {
// // // // //           headers: {
// // // // //             Authorization: `Bearer ${localStorage.getItem("ad-token")}`,
// // // // //           },
// // // // //         },
// // // // //       );
// // // // //       const data = response?.data?.data || response?.data || [];
// // // // //       console.log("📥 Patient Ticket API Response:");
// // // // //       console.table(data);
// // // // //       setTicketList(data);
// // // // //     } catch (error) {
// // // // //       console.error("❌ API Error:", error);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const toggleViewModal = (ticket = null) => {
// // // // //     setSelectedTicket(ticket);
// // // // //     setViewModal(!viewModal);
// // // // //   };

// // // // //   const toggleCreateModal = () => {
// // // // //     setCreateModal(!createModal);
// // // // //   };

// // // // //   const handleInputChange = (e) => {
// // // // //     const { name, value } = e.target;
// // // // //     setNewTicket({ ...newTicket, [name]: value });
// // // // //   };

// // // // //   const createTicket = async () => {
// // // // //     const userDataString = localStorage.getItem("userData");
// // // // //     if (!userDataString) return;
// // // // //     const userData = JSON.parse(userDataString);

// // // // //     try {
// // // // //       const payload = {
// // // // //         patientId: userData._id,
// // // // //         ...newTicket,
// // // // //       };
// // // // //       const res = await axiosConfig.post(
// // // // //         "/patient-ticket/ticket-create",
// // // // //         payload,
// // // // //       );
// // // // //       console.log("✅ Create Ticket Response:", res.data);
// // // // //       swal("Created!", "Ticket created successfully.", "success");
// // // // //       toggleCreateModal();
// // // // //       // Refresh list
// // // // //       fetchPatientTickets(userData._id);
// // // // //       // Reset form
// // // // //       setNewTicket({
// // // // //         orderId: "",
// // // // //         dateOfOrder: "",
// // // // //         concernName: "",
// // // // //         description: "",
// // // // //         priority: "Low",
// // // // //         status: "Open",
// // // // //       });
// // // // //     } catch (err) {
// // // // //       console.error("❌ Create Ticket Error:", err);
// // // // //       swal("Error", "Failed to create ticket.", "error");
// // // // //     }
// // // // //   };

// // // // //   const deleteTicket = async (ticketId) => {
// // // // //     const ok = await swal({
// // // // //       title: "Delete Ticket?",
// // // // //       icon: "warning",
// // // // //       buttons: ["No", "Yes"],
// // // // //     });
// // // // //     if (ok) {
// // // // //       try {
// // // // //         const res = await axiosConfig.delete(
// // // // //           `/patient-ticket/ticket-delete/${ticketId}`,
// // // // //         );
// // // // //         console.log("🗑 Delete Ticket Response:", res.data);
// // // // //         swal("Deleted!", "Ticket deleted successfully.", "success");
// // // // //         const userDataString = localStorage.getItem("userData");
// // // // //         if (userDataString) {
// // // // //           const userData = JSON.parse(userDataString);
// // // // //           if (userData._id) fetchPatientTickets(userData._id);
// // // // //         }
// // // // //       } catch (err) {
// // // // //         console.error("❌ Delete Error:", err);
// // // // //         swal("Error", "Failed to delete ticket.", "error");
// // // // //       }
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <Container fluid className="mt-4 text-dark">
// // // // //       {/* Page Header */}
// // // // //       <Row className="mb-3 align-items-center">
// // // // //         <Col>
// // // // //           <h3 className="text-dark border-bottom pb-2 font-weight-bold">
// // // // //             My Ticket History
// // // // //           </h3>
// // // // //         </Col>
// // // // //         <Col className="text-right">
// // // // //           <Button color="primary" onClick={toggleCreateModal}>
// // // // //             <Plus size={16} /> Create Ticket
// // // // //           </Button>
// // // // //         </Col>
// // // // //       </Row>

// // // // //       <Card className="border-0 shadow-sm">
// // // // //         <CardBody className="p-0">
// // // // //           <div className="table-responsive">
// // // // //             <Table hover className="text-center align-middle m-0 text-dark">
// // // // //               <thead className="bg-white border-bottom">
// // // // //                 <tr className="text-dark">
// // // // //                   <th className="py-3 font-weight-bold">#</th>
// // // // //                   <th className="py-3 font-weight-bold">Ticket ID</th>
// // // // //                   <th className="py-3 font-weight-bold">Date</th>
// // // // //                   <th className="py-3 font-weight-bold text-left">
// // // // //                     Description
// // // // //                   </th>
// // // // //                   <th className="py-3 font-weight-bold">Priority</th>
// // // // //                   <th className="py-3 font-weight-bold">Status</th>
// // // // //                   <th className="py-3 font-weight-bold">Action</th>
// // // // //                 </tr>
// // // // //               </thead>
// // // // //               <tbody className="text-dark">
// // // // //                 {loading ? (
// // // // //                   <tr>
// // // // //                     <td colSpan="7" className="py-5 text-center">
// // // // //                       <Spinner size="sm" color="dark" />{" "}
// // // // //                       <span className="ml-2">Loading Tickets...</span>
// // // // //                     </td>
// // // // //                   </tr>
// // // // //                 ) : ticketList.length > 0 ? (
// // // // //                   ticketList.map((ticket, index) => (
// // // // //                     <tr key={ticket._id} className="border-bottom">
// // // // //                       <td>{index + 1}</td>
// // // // //                       <td className="font-weight-bold">
// // // // //                         {ticket._id
// // // // //                           ?.substring(ticket._id.length - 8)
// // // // //                           .toUpperCase()}
// // // // //                       </td>
// // // // //                       <td>
// // // // //                         {ticket.createdAt
// // // // //                           ? new Date(ticket.createdAt).toLocaleDateString(
// // // // //                               "en-GB",
// // // // //                             )
// // // // //                           : "N/A"}
// // // // //                       </td>
// // // // //                       <td
// // // // //                         className="text-left text-truncate"
// // // // //                         style={{ maxWidth: "250px" }}
// // // // //                       >
// // // // //                         {ticket.description || "No Description"}
// // // // //                       </td>
// // // // //                       <td>{ticket.priority || "Low"}</td>
// // // // //                       <td>{ticket.status || "Open"}</td>
// // // // //                       <td className="d-flex justify-content-center gap-2">
// // // // //                         <Eye
// // // // //                           size={18}
// // // // //                           className="text-success cursor-pointer"
// // // // //                           onClick={() => toggleViewModal(ticket)}
// // // // //                         />
// // // // //                         <Edit
// // // // //                           size={18}
// // // // //                           className="text-primary cursor-pointer"
// // // // //                           onClick={() => console.log("Update Ticket:", ticket)}
// // // // //                         />
// // // // //                         <Trash2
// // // // //                           size={18}
// // // // //                           className="text-danger cursor-pointer"
// // // // //                           onClick={() => deleteTicket(ticket._id)}
// // // // //                         />
// // // // //                       </td>
// // // // //                     </tr>
// // // // //                   ))
// // // // //                 ) : (
// // // // //                   <tr>
// // // // //                     <td
// // // // //                       colSpan="7"
// // // // //                       className="py-5 text-center font-weight-bold"
// // // // //                     >
// // // // //                       No history found.
// // // // //                     </td>
// // // // //                   </tr>
// // // // //                 )}
// // // // //               </tbody>
// // // // //             </Table>
// // // // //           </div>
// // // // //         </CardBody>
// // // // //       </Card>

// // // // //       {/* ----------------- VIEW DATA POPUP (MODAL) ----------------- */}
// // // // //       <Modal
// // // // //         isOpen={viewModal}
// // // // //         toggle={() => toggleViewModal()}
// // // // //         size="lg"
// // // // //         centered
// // // // //       >
// // // // //         <ModalHeader
// // // // //           toggle={() => toggleViewModal()}
// // // // //           className="text-dark font-weight-bold"
// // // // //         >
// // // // //           Ticket Details
// // // // //         </ModalHeader>
// // // // //         <ModalBody className="text-dark">
// // // // //           {selectedTicket && (
// // // // //             <div className="p-2">
// // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // //                 <Col sm="4" className="font-weight-bold">
// // // // //                   Full Ticket ID:
// // // // //                 </Col>
// // // // //                 <Col sm="8">{selectedTicket._id}</Col>
// // // // //               </Row>
// // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // //                 <Col sm="4" className="font-weight-bold">
// // // // //                   Order ID:
// // // // //                 </Col>
// // // // //                 <Col sm="8">{selectedTicket.orderId || "N/A"}</Col>
// // // // //               </Row>
// // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // //                 <Col sm="4" className="font-weight-bold">
// // // // //                   Patient Name:
// // // // //                 </Col>
// // // // //                 <Col sm="8">{selectedTicket.patientId?.fullname || "N/A"}</Col>
// // // // //               </Row>
// // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // //                 <Col sm="4" className="font-weight-bold">
// // // // //                   Patient Email:
// // // // //                 </Col>
// // // // //                 <Col sm="8">{selectedTicket.patientId?.email || "N/A"}</Col>
// // // // //               </Row>
// // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // //                 <Col sm="4" className="font-weight-bold">
// // // // //                   Description:
// // // // //                 </Col>
// // // // //                 <Col sm="8" style={{ whiteSpace: "pre-wrap" }}>
// // // // //                   {selectedTicket.description}
// // // // //                 </Col>
// // // // //               </Row>
// // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // //                 <Col sm="4" className="font-weight-bold">
// // // // //                   Priority:
// // // // //                 </Col>
// // // // //                 <Col sm="8">{selectedTicket.priority}</Col>
// // // // //               </Row>
// // // // //               <Row className="mb-3 border-bottom pb-2">
// // // // //                 <Col sm="4" className="font-weight-bold">
// // // // //                   Status:
// // // // //                 </Col>
// // // // //                 <Col sm="8">{selectedTicket.status}</Col>
// // // // //               </Row>
// // // // //               <Row className="mb-3">
// // // // //                 <Col sm="4" className="font-weight-bold">
// // // // //                   Created At:
// // // // //                 </Col>
// // // // //                 <Col sm="8">
// // // // //                   {new Date(selectedTicket.createdAt).toLocaleString()}
// // // // //                 </Col>
// // // // //               </Row>
// // // // //             </div>
// // // // //           )}
// // // // //         </ModalBody>
// // // // //         <ModalFooter>
// // // // //           <Button color="dark" onClick={() => toggleViewModal()}>
// // // // //             Close
// // // // //           </Button>
// // // // //         </ModalFooter>
// // // // //       </Modal>

// // // // //       {/* ----------------- CREATE TICKET MODAL ----------------- */}
// // // // //       <Modal isOpen={createModal} toggle={toggleCreateModal} size="lg" centered>
// // // // //         <ModalHeader
// // // // //           toggle={toggleCreateModal}
// // // // //           className="text-dark font-weight-bold"
// // // // //         >
// // // // //           Create New Ticket
// // // // //         </ModalHeader>
// // // // //         <ModalBody>
// // // // //           <Form>
// // // // //             <FormGroup>
// // // // //               <Label>Order ID</Label>
// // // // //               <Input
// // // // //                 type="text"
// // // // //                 name="orderId"
// // // // //                 value={newTicket.orderId}
// // // // //                 onChange={handleInputChange}
// // // // //               />
// // // // //             </FormGroup>
// // // // //             <FormGroup>
// // // // //               <Label>Date of Order</Label>
// // // // //               <Input
// // // // //                 type="date"
// // // // //                 name="dateOfOrder"
// // // // //                 value={newTicket.dateOfOrder}
// // // // //                 onChange={handleInputChange}
// // // // //               />
// // // // //             </FormGroup>
// // // // //             <FormGroup>
// // // // //               <Label>Concern Name</Label>
// // // // //               <Input
// // // // //                 type="text"
// // // // //                 name="concernName"
// // // // //                 value={newTicket.concernName}
// // // // //                 onChange={handleInputChange}
// // // // //               />
// // // // //             </FormGroup>
// // // // //             <FormGroup>
// // // // //               <Label>Description</Label>
// // // // //               <Input
// // // // //                 type="textarea"
// // // // //                 name="description"
// // // // //                 value={newTicket.description}
// // // // //                 onChange={handleInputChange}
// // // // //               />
// // // // //             </FormGroup>
// // // // //             <FormGroup>
// // // // //               <Label>Priority</Label>
// // // // //               <Input
// // // // //                 type="select"
// // // // //                 name="priority"
// // // // //                 value={newTicket.priority}
// // // // //                 onChange={handleInputChange}
// // // // //               >
// // // // //                 <option>Low</option>
// // // // //                 <option>Medium</option>
// // // // //                 <option>High</option>
// // // // //               </Input>
// // // // //             </FormGroup>
// // // // //             <FormGroup>
// // // // //               <Label>Status</Label>
// // // // //               <Input
// // // // //                 type="select"
// // // // //                 name="status"
// // // // //                 value={newTicket.status}
// // // // //                 onChange={handleInputChange}
// // // // //               >
// // // // //                 <option>Open</option>
// // // // //                 <option>Close</option>
// // // // //                 <option>Complete</option>
// // // // //                 <option>Reject</option>
// // // // //               </Input>
// // // // //             </FormGroup>
// // // // //           </Form>
// // // // //         </ModalBody>
// // // // //         <ModalFooter>
// // // // //           <Button color="primary" onClick={createTicket}>
// // // // //             Create
// // // // //           </Button>
// // // // //           <Button color="secondary" onClick={toggleCreateModal}>
// // // // //             Cancel
// // // // //           </Button>
// // // // //         </ModalFooter>
// // // // //       </Modal>
// // // // //     </Container>
// // // // //   );
// // // // // };

// // // // // export default PTtickethistory;

// // // // import React, { useState, useEffect } from "react";
// // // // import {
// // // //   Card,
// // // //   CardBody,
// // // //   Table,
// // // //   Spinner,
// // // //   Row,
// // // //   Col,
// // // //   Container,
// // // //   Button,
// // // //   Modal,
// // // //   ModalHeader,
// // // //   ModalBody,
// // // //   ModalFooter,
// // // //   Form,
// // // //   FormGroup,
// // // //   Label,
// // // //   Input,
// // // //   Badge,
// // // // } from "reactstrap";
// // // // import { Eye, Edit, Trash2, Plus } from "react-feather";
// // // // import axiosConfig from "../../../../axiosConfig";
// // // // import swal from "sweetalert";

// // // // const PTtickethistory = () => {
// // // //   const [ticketList, setTicketList] = useState([]);
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [categories, setCategories] = useState([]);
// // // //   const [subCategories, setSubCategories] = useState([]);

// // // //   // Logged-in Patient Logic
// // // //   const userData = JSON.parse(localStorage.getItem("userData") || "{}");
// // // //   const loggedInPatientId = userData?._id || ""; // localStorage se ID li

// // // //   const [viewModal, setViewModal] = useState(false);
// // // //   const [createModal, setCreateModal] = useState(false);
// // // //   const [editModal, setEditModal] = useState(false);
// // // //   const [selectedTicket, setSelectedTicket] = useState(null);

// // // //   const [formData, setFormData] = useState({
// // // //     ticketCategoryId: "",
// // // //     ticketSubCategoryId: "",
// // // //     ticketTitle: "",
// // // //     description: "",
// // // //     priority: "Low",
// // // //     status: "Open",
// // // //     image: null,
// // // //   });

// // // //   useEffect(() => {
// // // //     console.log("🛠️ Initializing Panel for Patient ID:", loggedInPatientId);
// // // //     fetchDropdownData();
// // // //     fetchAllTickets();
// // // //   }, []);

// // // //   // 1. GET ALL CATEGORIES & SUBCATEGORIES
// // // //   const fetchDropdownData = async () => {
// // // //     try {
// // // //       console.log("📡 API CALL → Fetching Categories & SubCategories...");
// // // //       const [catRes, subRes] = await Promise.all([
// // // //         axiosConfig.get("/ticket-category/getall"),
// // // //         axiosConfig.get("/ticket-subcategory/getall"),
// // // //       ]);
// // // //       console.log("✅ Categories Received:", catRes.data.data);
// // // //       console.log("✅ SubCategories Received:", subRes.data.data);
// // // //       setCategories(catRes.data?.data || []);
// // // //       setSubCategories(subRes.data?.data || []);
// // // //     } catch (err) {
// // // //       console.error("❌ Dropdown Fetch Error:", err);
// // // //     }
// // // //   };

// // // //   // 2. GET ALL TICKETS
// // // //   const fetchAllTickets = async () => {
// // // //     setLoading(true);
// // // //     try {
// // // //       console.log("📡 API CALL → GET /patient-ticket/ticket-view-all");
// // // //       const res = await axiosConfig.get("/patient-ticket/ticket-view-all");
// // // //       console.log("🎟️ Tickets List Response:", res.data);
// // // //       setTicketList(res.data?.data || []);
// // // //     } catch (err) {
// // // //       console.error("❌ Fetch Tickets Error:", err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const handleInputChange = (e) => {
// // // //     const { name, value, files } = e.target;
// // // //     setFormData({ ...formData, [name]: files ? files[0] : value });
// // // //   };

// // // //   // 3. POST - CREATE TICKET
// // // //   const handleCreateSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     console.log("🚀 FLOW START: Create Ticket");

// // // //     const payload = new FormData();
// // // //     payload.append("patientId", loggedInPatientId); // Fixed from localStorage
// // // //     payload.append("ticketCategoryId", formData.ticketCategoryId);
// // // //     payload.append("ticketSubCategoryId", formData.ticketSubCategoryId);
// // // //     payload.append("ticketTitle", formData.ticketTitle);
// // // //     payload.append("description", formData.description);
// // // //     payload.append("priority", formData.priority);
// // // //     payload.append("status", formData.status);
// // // //     if (formData.image) payload.append("image", formData.image);

// // // //     console.log("📦 CREATE PAYLOAD:");
// // // //     for (let pair of payload.entries()) console.log(`${pair[0]}: ${pair[1]}`);

// // // //     try {
// // // //       const res = await axiosConfig.post(
// // // //         "/patient-ticket/ticket-create",
// // // //         payload,
// // // //       );
// // // //       console.log("✅ CREATE SUCCESS:", res.data);
// // // //       swal("Success", "Ticket Created Successfully", "success");
// // // //       setCreateModal(false);
// // // //       fetchAllTickets();
// // // //       resetForm();
// // // //     } catch (err) {
// // // //       console.error("❌ CREATE FAILED:", err.response?.data || err);
// // // //       swal("Error", err.response?.data?.message || "Creation Failed", "error");
// // // //     }
// // // //   };

// // // //   // 4. PUT - UPDATE TICKET
// // // //   const handleUpdateSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     console.log("🚀 FLOW START: Update Ticket ID:", selectedTicket._id);

// // // //     const payload = new FormData();
// // // //     payload.append("ticketTitle", formData.ticketTitle);
// // // //     payload.append("description", formData.description);
// // // //     payload.append("priority", formData.priority);
// // // //     payload.append("status", formData.status);
// // // //     if (formData.image) payload.append("image", formData.image);

// // // //     try {
// // // //       const res = await axiosConfig.put(
// // // //         `/patient-ticket/ticket-update/${selectedTicket._id}`,
// // // //         payload,
// // // //       );
// // // //       console.log("✅ UPDATE SUCCESS:", res.data);
// // // //       swal("Updated", "Ticket Updated Successfully", "success");
// // // //       setEditModal(false);
// // // //       fetchAllTickets();
// // // //     } catch (err) {
// // // //       console.error("❌ UPDATE FAILED:", err.response?.data);
// // // //       swal("Error", "Update Failed", "error");
// // // //     }
// // // //   };

// // // //   // 5. DELETE TICKET
// // // //   const deleteTicket = async (id) => {
// // // //     const ok = await swal({
// // // //       title: "Are you sure?",
// // // //       icon: "warning",
// // // //       buttons: ["No", "Yes"],
// // // //     });
// // // //     if (ok) {
// // // //       try {
// // // //         console.log("📡 API CALL → DELETE Ticket ID:", id);
// // // //         const res = await axiosConfig.delete(
// // // //           `/patient-ticket/ticket-delete/${id}`,
// // // //         );
// // // //         console.log("✅ DELETE SUCCESS:", res.data);
// // // //         swal("Deleted", "Ticket Removed", "success");
// // // //         fetchAllTickets();
// // // //       } catch (err) {
// // // //         console.error("❌ DELETE FAILED:", err);
// // // //       }
// // // //     }
// // // //   };

// // // //   const resetForm = () => {
// // // //     setFormData({
// // // //       ticketCategoryId: "",
// // // //       ticketSubCategoryId: "",
// // // //       ticketTitle: "",
// // // //       description: "",
// // // //       priority: "Low",
// // // //       status: "Open",
// // // //       image: null,
// // // //     });
// // // //   };

// // // //   return (
// // // //     <Container fluid className="mt-4">
// // // //       <Row className="mb-3">
// // // //         <Col>
// // // //           <h3>My Support Tickets</h3>
// // // //         </Col>
// // // //         <Col className="text-right">
// // // //           <Button
// // // //             color="primary"
// // // //             onClick={() => {
// // // //               resetForm();
// // // //               setCreateModal(true);
// // // //             }}
// // // //           >
// // // //             <Plus size={16} /> New Ticket
// // // //           </Button>
// // // //         </Col>
// // // //       </Row>

// // // //       <Card className="shadow-sm">
// // // //         <CardBody className="p-0">
// // // //           <Table hover responsive className="text-center m-0">
// // // //             <thead>
// // // //               <tr>
// // // //                 <th>#</th>
// // // //                 <th>Category</th>
// // // //                 <th>Title</th>
// // // //                 <th>Status</th>
// // // //                 <th>Date</th>
// // // //                 <th>Action</th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody>
// // // //               {loading ? (
// // // //                 <tr>
// // // //                   <td colSpan="6">
// // // //                     <Spinner color="primary" />
// // // //                   </td>
// // // //                 </tr>
// // // //               ) : ticketList.length > 0 ? (
// // // //                 ticketList.map((ticket, idx) => (
// // // //                   <tr key={ticket._id}>
// // // //                     <td>{idx + 1}</td>
// // // //                     <td>{ticket.ticketCategoryId?.ticketCategory || "N/A"}</td>
// // // //                     <td>{ticket.ticketTitle || "No Title"}</td>
// // // //                     <td>
// // // //                       <Badge
// // // //                         color={
// // // //                           ticket.status === "Open" ? "success" : "secondary"
// // // //                         }
// // // //                       >
// // // //                         {ticket.status}
// // // //                       </Badge>
// // // //                     </td>
// // // //                     <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
// // // //                     <td>
// // // //                       <Eye
// // // //                         size={18}
// // // //                         className="text-success cursor-pointer mr-2"
// // // //                         onClick={() => {
// // // //                           setSelectedTicket(ticket);
// // // //                           setViewModal(true);
// // // //                         }}
// // // //                       />
// // // //                       <Edit
// // // //                         size={18}
// // // //                         className="text-primary cursor-pointer mr-2"
// // // //                         onClick={() => {
// // // //                           setSelectedTicket(ticket);
// // // //                           setFormData({
// // // //                             ticketTitle: ticket.ticketTitle,
// // // //                             description: ticket.description,
// // // //                             status: ticket.status,
// // // //                             priority: ticket.priority,
// // // //                             ticketCategoryId:
// // // //                               ticket.ticketCategoryId?._id ||
// // // //                               ticket.ticketCategoryId,
// // // //                             ticketSubCategoryId:
// // // //                               ticket.ticketSubCategoryId?._id ||
// // // //                               ticket.ticketSubCategoryId,
// // // //                           });
// // // //                           setEditModal(true);
// // // //                         }}
// // // //                       />
// // // //                       <Trash2
// // // //                         size={18}
// // // //                         className="text-danger cursor-pointer"
// // // //                         onClick={() => deleteTicket(ticket._id)}
// // // //                       />
// // // //                     </td>
// // // //                   </tr>
// // // //                 ))
// // // //               ) : (
// // // //                 <tr>
// // // //                   <td colSpan="6" className="py-4">
// // // //                     No tickets found.
// // // //                   </td>
// // // //                 </tr>
// // // //               )}
// // // //             </tbody>
// // // //           </Table>
// // // //         </CardBody>
// // // //       </Card>

// // // //       {/* CREATE / EDIT MODAL */}
// // // //       <Modal
// // // //         isOpen={createModal || editModal}
// // // //         toggle={() => {
// // // //           setCreateModal(false);
// // // //           setEditModal(false);
// // // //         }}
// // // //         size="lg"
// // // //       >
// // // //         <ModalHeader
// // // //           toggle={() => {
// // // //             setCreateModal(false);
// // // //             setEditModal(false);
// // // //           }}
// // // //         >
// // // //           {editModal ? "Update Ticket" : "Raise New Ticket"}
// // // //         </ModalHeader>
// // // //         <Form onSubmit={editModal ? handleUpdateSubmit : handleCreateSubmit}>
// // // //           <ModalBody>
// // // //             <Row>
// // // //               <Col md="12" className="mb-2">
// // // //                 <Badge color="light-info">
// // // //                   Patient ID: {loggedInPatientId}
// // // //                 </Badge>
// // // //               </Col>
// // // //               <Col md="6">
// // // //                 <FormGroup>
// // // //                   <Label>Category</Label>
// // // //                   <Input
// // // //                     type="select"
// // // //                     required
// // // //                     name="ticketCategoryId"
// // // //                     value={formData.ticketCategoryId}
// // // //                     onChange={handleInputChange}
// // // //                   >
// // // //                     <option value="">--Select Category--</option>
// // // //                     {categories.map((c) => (
// // // //                       <option key={c._id} value={c._id}>
// // // //                         {c.ticketCategory}
// // // //                       </option>
// // // //                     ))}
// // // //                   </Input>
// // // //                 </FormGroup>
// // // //               </Col>
// // // //               <Col md="6">
// // // //                 <FormGroup>
// // // //                   <Label>SubCategory</Label>
// // // //                   <Input
// // // //                     type="select"
// // // //                     required
// // // //                     name="ticketSubCategoryId"
// // // //                     value={formData.ticketSubCategoryId}
// // // //                     onChange={handleInputChange}
// // // //                   >
// // // //                     <option value="">--Select SubCategory--</option>
// // // //                     {subCategories.map((s) => (
// // // //                       <option key={s._id} value={s._id}>
// // // //                         {s.ticketSubCategory || s.adminTicketSubCategory}
// // // //                       </option>
// // // //                     ))}
// // // //                   </Input>
// // // //                 </FormGroup>
// // // //               </Col>
// // // //               <Col md="12">
// // // //                 <FormGroup>
// // // //                   <Label>Ticket Title</Label>
// // // //                   <Input
// // // //                     required
// // // //                     name="ticketTitle"
// // // //                     value={formData.ticketTitle}
// // // //                     onChange={handleInputChange}
// // // //                     placeholder="What is the issue?"
// // // //                   />
// // // //                 </FormGroup>
// // // //               </Col>
// // // //               <Col md="12">
// // // //                 <FormGroup>
// // // //                   <Label>Description</Label>
// // // //                   <Input
// // // //                     type="textarea"
// // // //                     name="description"
// // // //                     value={formData.description}
// // // //                     onChange={handleInputChange}
// // // //                     rows="3"
// // // //                   />
// // // //                 </FormGroup>
// // // //               </Col>
// // // //               <Col md="6">
// // // //                 <FormGroup>
// // // //                   <Label>Priority</Label>
// // // //                   <Input
// // // //                     type="select"
// // // //                     name="priority"
// // // //                     value={formData.priority}
// // // //                     onChange={handleInputChange}
// // // //                   >
// // // //                     <option>Low</option>
// // // //                     <option>Medium</option>
// // // //                     <option>High</option>
// // // //                   </Input>
// // // //                 </FormGroup>
// // // //               </Col>
// // // //               <Col md="6">
// // // //                 <FormGroup>
// // // //                   <Label>Status</Label>
// // // //                   <Input
// // // //                     type="select"
// // // //                     name="status"
// // // //                     value={formData.status}
// // // //                     onChange={handleInputChange}
// // // //                   >
// // // //                     <option>Open</option>
// // // //                     <option>Close</option>
// // // //                     <option>Complete</option>
// // // //                     <option>Reject</option>
// // // //                   </Input>
// // // //                 </FormGroup>
// // // //               </Col>
// // // //               <Col md="12">
// // // //                 <FormGroup>
// // // //                   <Label>Attachment (Image)</Label>
// // // //                   <Input
// // // //                     type="file"
// // // //                     name="image"
// // // //                     onChange={handleInputChange}
// // // //                   />
// // // //                 </FormGroup>
// // // //               </Col>
// // // //             </Row>
// // // //           </ModalBody>
// // // //           <ModalFooter>
// // // //             <Button color="primary" type="submit">
// // // //               {editModal ? "Update Ticket" : "Submit Ticket"}
// // // //             </Button>
// // // //           </ModalFooter>
// // // //         </Form>
// // // //       </Modal>

// // // //       {/* VIEW MODAL */}
// // // //       <Modal isOpen={viewModal} toggle={() => setViewModal(false)}>
// // // //         <ModalHeader toggle={() => setViewModal(false)}>
// // // //           Ticket Details
// // // //         </ModalHeader>
// // // //         <ModalBody>
// // // //           {selectedTicket && (
// // // //             <div className="p-2">
// // // //               <p>
// // // //                 <b>Title:</b> {selectedTicket.ticketTitle}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Category:</b>{" "}
// // // //                 {selectedTicket.ticketCategoryId?.ticketCategory}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Description:</b> {selectedTicket.description}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Status:</b>{" "}
// // // //                 <Badge color="success">{selectedTicket.status}</Badge>
// // // //               </p>
// // // //               {selectedTicket.image && (
// // // //                 <div className="mt-2 text-center">
// // // //                   <img
// // // //                     src={`https://node.rxchartsquare.com/Images/${selectedTicket.image}`}
// // // //                     width="80%"
// // // //                     alt="attachment"
// // // //                     className="rounded shadow"
// // // //                   />
// // // //                 </div>
// // // //               )}
// // // //             </div>
// // // //           )}
// // // //         </ModalBody>
// // // //       </Modal>
// // // //     </Container>
// // // //   );
// // // // };

// // // // export default PTtickethistory;

// // // import React, { useState, useEffect } from "react";
// // // import {
// // //   Card,
// // //   CardBody,
// // //   Table,
// // //   Spinner,
// // //   Row,
// // //   Col,
// // //   Container,
// // //   Button,
// // //   Modal,
// // //   ModalHeader,
// // //   ModalBody,
// // //   ModalFooter,
// // //   Form,
// // //   FormGroup,
// // //   Label,
// // //   Input,
// // //   Badge,
// // // } from "reactstrap";
// // // import { Eye, Edit, Trash2, Plus } from "react-feather";
// // // import axiosConfig from "../../../../axiosConfig";
// // // import swal from "sweetalert";

// // // const PTtickethistory = () => {
// // //   const [ticketList, setTicketList] = useState([]);
// // //   const [loading, setLoading] = useState(false);
// // //   const [categories, setCategories] = useState([]);
// // //   const [subCategories, setSubCategories] = useState([]);

// // //   // ================= DEBUG LOGGED IN USER =================
// // //   const rawUserData = localStorage.getItem("userData");
// // //   const userData = rawUserData ? JSON.parse(rawUserData) : {};

// // //   // Aksar ID '_id' ya 'id' ya 'userId' ke naam se hoti hai
// // //   const loggedInPatientId = userData?._id || userData?.id || "";

// // //   useEffect(() => {
// // //     console.log("🔍 FULL USER DATA FROM STORAGE:", userData);
// // //     console.log("🆔 DETECTED PATIENT ID:", loggedInPatientId);

// // //     fetchDropdownData();
// // //     fetchAllTickets();
// // //   }, []);
// // //   // =========================================================

// // //   const [viewModal, setViewModal] = useState(false);
// // //   const [createModal, setCreateModal] = useState(false);
// // //   const [editModal, setEditModal] = useState(false);
// // //   const [selectedTicket, setSelectedTicket] = useState(null);

// // //   const [formData, setFormData] = useState({
// // //     ticketCategoryId: "",
// // //     ticketSubCategoryId: "",
// // //     ticketTitle: "",
// // //     description: "",
// // //     priority: "Low",
// // //     status: "Open",
// // //     image: null,
// // //   });

// // //   // 1. GET ALL DROPDOWNS
// // //   const fetchDropdownData = async () => {
// // //     try {
// // //       console.log("📡 API CALL → Fetching Categories & SubCategories...");
// // //       const [catRes, subRes] = await Promise.all([
// // //         axiosConfig.get("/ticket-category/getall"),
// // //         axiosConfig.get("/ticket-subcategory/getall"),
// // //       ]);
// // //       setCategories(catRes.data?.data || []);
// // //       setSubCategories(subRes.data?.data || []);
// // //       console.log("✅ Dropdowns Loaded");
// // //     } catch (err) {
// // //       console.error("❌ Dropdown Fetch Error:", err);
// // //     }
// // //   };

// // //   // 2. GET TICKETS
// // //   const fetchAllTickets = async () => {
// // //     setLoading(true);
// // //     try {
// // //       console.log("📡 API CALL → Fetching All Tickets...");
// // //       const res = await axiosConfig.get("/patient-ticket/ticket-view-all");
// // //       console.log("🎟️ TICKETS LIST:", res.data);
// // //       setTicketList(res.data?.data || []);
// // //     } catch (err) {
// // //       console.error("❌ Fetch Tickets Error:", err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleInputChange = (e) => {
// // //     const { name, value, files } = e.target;
// // //     setFormData({ ...formData, [name]: files ? files[0] : value });
// // //   };

// // //   // 3. CREATE TICKET (POST)
// // //   const handleCreateSubmit = async (e) => {
// // //     e.preventDefault();

// // //     if (!loggedInPatientId) {
// // //       swal("Error", "No Logged-in User Found!", "error");
// // //       return;
// // //     }

// // //     console.log("🚀 STARTING CREATE TICKET FLOW");
// // //     const payload = new FormData();
// // //     payload.append("patientId", loggedInPatientId);
// // //     payload.append("ticketCategoryId", formData.ticketCategoryId);
// // //     payload.append("ticketSubCategoryId", formData.ticketSubCategoryId);
// // //     payload.append("ticketTitle", formData.ticketTitle);
// // //     payload.append("description", formData.description);
// // //     payload.append("priority", formData.priority);
// // //     payload.append("status", formData.status);
// // //     if (formData.image) payload.append("image", formData.image);

// // //     console.log("📦 PAYLOAD SENT TO BACKEND:");
// // //     for (let [key, value] of payload.entries()) {
// // //       console.log(`${key}:`, value);
// // //     }

// // //     try {
// // //       const res = await axiosConfig.post(
// // //         "/patient-ticket/ticket-create",
// // //         payload,
// // //       );
// // //       console.log("✅ CREATE RESPONSE:", res.data);
// // //       swal("Success", "Ticket Created!", "success");
// // //       setCreateModal(false);
// // //       fetchAllTickets();
// // //       resetForm();
// // //     } catch (err) {
// // //       console.error("❌ CREATE ERROR DETAILS:", err.response?.data);
// // //       swal(
// // //         "Error",
// // //         err.response?.data?.message || "Internal Server Error",
// // //         "error",
// // //       );
// // //     }
// // //   };

// // //   // 4. UPDATE TICKET (PUT)
// // //   const handleUpdateSubmit = async (e) => {
// // //     e.preventDefault();
// // //     console.log("🚀 STARTING UPDATE TICKET FLOW FOR ID:", selectedTicket._id);

// // //     const payload = new FormData();
// // //     payload.append("ticketTitle", formData.ticketTitle);
// // //     payload.append("description", formData.description);
// // //     payload.append("priority", formData.priority);
// // //     payload.append("status", formData.status);
// // //     if (formData.image) payload.append("image", formData.image);

// // //     try {
// // //       const res = await axiosConfig.put(
// // //         `/patient-ticket/ticket-update/${selectedTicket._id}`,
// // //         payload,
// // //       );
// // //       console.log("✅ UPDATE RESPONSE:", res.data);
// // //       swal("Updated", "Ticket Updated!", "success");
// // //       setEditModal(false);
// // //       fetchAllTickets();
// // //     } catch (err) {
// // //       console.error("❌ UPDATE ERROR:", err.response?.data);
// // //       swal("Error", "Update Failed", "error");
// // //     }
// // //   };

// // //   // 5. DELETE TICKET
// // //   const deleteTicket = async (id) => {
// // //     const ok = await swal({
// // //       title: "Delete?",
// // //       icon: "warning",
// // //       buttons: ["No", "Yes"],
// // //     });
// // //     if (ok) {
// // //       try {
// // //         console.log("📡 API CALL → Deleting Ticket ID:", id);
// // //         const res = await axiosConfig.delete(
// // //           `/patient-ticket/ticket-delete/${id}`,
// // //         );
// // //         console.log("✅ DELETE RESPONSE:", res.data);
// // //         fetchAllTickets();
// // //       } catch (err) {
// // //         console.error(err);
// // //       }
// // //     }
// // //   };

// // //   const resetForm = () => {
// // //     setFormData({
// // //       ticketCategoryId: "",
// // //       ticketSubCategoryId: "",
// // //       ticketTitle: "",
// // //       description: "",
// // //       priority: "Low",
// // //       status: "Open",
// // //       image: null,
// // //     });
// // //   };

// // //   return (
// // //     <Container fluid className="mt-4">
// // //       <Row className="mb-3">
// // //         <Col>
// // //           <h3>Patient Tickets</h3>
// // //         </Col>
// // //         <Col className="text-right">
// // //           <Button
// // //             color="primary"
// // //             onClick={() => {
// // //               resetForm();
// // //               setCreateModal(true);
// // //             }}
// // //           >
// // //             + Create Ticket
// // //           </Button>
// // //         </Col>
// // //       </Row>

// // //       <Card className="shadow-sm">
// // //         <CardBody className="p-0">
// // //           <Table hover responsive className="text-center m-0">
// // //             <thead>
// // //               <tr>
// // //                 <th>#</th>
// // //                 <th>Category</th>
// // //                 <th>Title</th>
// // //                 <th>Status</th>
// // //                 <th>Action</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {loading ? (
// // //                 <tr>
// // //                   <td colSpan="5">
// // //                     <Spinner />
// // //                   </td>
// // //                 </tr>
// // //               ) : (
// // //                 ticketList.map((ticket, idx) => (
// // //                   <tr key={ticket._id}>
// // //                     <td>{idx + 1}</td>
// // //                     <td>{ticket.ticketCategoryId?.ticketCategory || "N/A"}</td>
// // //                     <td>{ticket.ticketTitle || "—"}</td>
// // //                     <td>
// // //                       <Badge color="info">{ticket.status}</Badge>
// // //                     </td>
// // //                     <td>
// // //                       <Eye
// // //                         size={18}
// // //                         className="text-success cursor-pointer mr-2"
// // //                         onClick={() => {
// // //                           setSelectedTicket(ticket);
// // //                           setViewModal(true);
// // //                         }}
// // //                       />
// // //                       <Edit
// // //                         size={18}
// // //                         className="text-primary cursor-pointer mr-2"
// // //                         onClick={() => {
// // //                           setSelectedTicket(ticket);
// // //                           setFormData({
// // //                             ticketTitle: ticket.ticketTitle,
// // //                             description: ticket.description,
// // //                             status: ticket.status,
// // //                             priority: ticket.priority,
// // //                             ticketCategoryId:
// // //                               ticket.ticketCategoryId?._id ||
// // //                               ticket.ticketCategoryId,
// // //                             ticketSubCategoryId:
// // //                               ticket.ticketSubCategoryId?._id ||
// // //                               ticket.ticketSubCategoryId,
// // //                           });
// // //                           setEditModal(true);
// // //                         }}
// // //                       />
// // //                       <Trash2
// // //                         size={18}
// // //                         className="text-danger cursor-pointer"
// // //                         onClick={() => deleteTicket(ticket._id)}
// // //                       />
// // //                     </td>
// // //                   </tr>
// // //                 ))
// // //               )}
// // //             </tbody>
// // //           </Table>
// // //         </CardBody>
// // //       </Card>

// // //       {/* CREATE / EDIT MODAL */}
// // //       <Modal
// // //         isOpen={createModal || editModal}
// // //         toggle={() => {
// // //           setCreateModal(false);
// // //           setEditModal(false);
// // //         }}
// // //         size="lg"
// // //       >
// // //         <ModalHeader>
// // //           {editModal ? "Update Ticket" : "Create New Ticket"}
// // //         </ModalHeader>
// // //         <Form onSubmit={editModal ? handleUpdateSubmit : handleCreateSubmit}>
// // //           <ModalBody>
// // //             <Row>
// // //               <Col md="12" className="mb-2">
// // //                 <p className="text-muted">
// // //                   Logged In Patient ID: <b>{loggedInPatientId}</b>
// // //                 </p>
// // //               </Col>
// // //               <Col md="6">
// // //                 <FormGroup>
// // //                   <Label>Category</Label>
// // //                   <Input
// // //                     type="select"
// // //                     required
// // //                     name="ticketCategoryId"
// // //                     value={formData.ticketCategoryId}
// // //                     onChange={handleInputChange}
// // //                   >
// // //                     <option value="">--Select--</option>
// // //                     {categories.map((c) => (
// // //                       <option key={c._id} value={c._id}>
// // //                         {c.ticketCategory}
// // //                       </option>
// // //                     ))}
// // //                   </Input>
// // //                 </FormGroup>
// // //               </Col>
// // //               <Col md="6">
// // //                 <FormGroup>
// // //                   <Label>SubCategory</Label>
// // //                   <Input
// // //                     type="select"
// // //                     required
// // //                     name="ticketSubCategoryId"
// // //                     value={formData.ticketSubCategoryId}
// // //                     onChange={handleInputChange}
// // //                   >
// // //                     <option value="">--Select--</option>
// // //                     {subCategories.map((s) => (
// // //                       <option key={s._id} value={s._id}>
// // //                         {s.ticketSubCategory || s.adminTicketSubCategory}
// // //                       </option>
// // //                     ))}
// // //                   </Input>
// // //                 </FormGroup>
// // //               </Col>
// // //               <Col md="12">
// // //                 <FormGroup>
// // //                   <Label>Ticket Title</Label>
// // //                   <Input
// // //                     required
// // //                     name="ticketTitle"
// // //                     value={formData.ticketTitle}
// // //                     onChange={handleInputChange}
// // //                   />
// // //                 </FormGroup>
// // //               </Col>
// // //               <Col md="12">
// // //                 <FormGroup>
// // //                   <Label>Description</Label>
// // //                   <Input
// // //                     type="textarea"
// // //                     name="description"
// // //                     value={formData.description}
// // //                     onChange={handleInputChange}
// // //                   />
// // //                 </FormGroup>
// // //               </Col>
// // //               <Col md="6">
// // //                 <FormGroup>
// // //                   <Label>Priority</Label>
// // //                   <Input
// // //                     type="select"
// // //                     name="priority"
// // //                     value={formData.priority}
// // //                     onChange={handleInputChange}
// // //                   >
// // //                     <option>Low</option>
// // //                     <option>Medium</option>
// // //                     <option>High</option>
// // //                   </Input>
// // //                 </FormGroup>
// // //               </Col>
// // //               <Col md="6">
// // //                 <FormGroup>
// // //                   <Label>Status</Label>
// // //                   <Input
// // //                     type="select"
// // //                     name="status"
// // //                     value={formData.status}
// // //                     onChange={handleInputChange}
// // //                   >
// // //                     <option>Open</option>
// // //                     <option>Close</option>
// // //                     <option>Complete</option>
// // //                     <option>Reject</option>
// // //                   </Input>
// // //                 </FormGroup>
// // //               </Col>
// // //               <Col md="12">
// // //                 <FormGroup>
// // //                   <Label>Attachment</Label>
// // //                   <Input
// // //                     type="file"
// // //                     name="image"
// // //                     onChange={handleInputChange}
// // //                   />
// // //                 </FormGroup>
// // //               </Col>
// // //             </Row>
// // //           </ModalBody>
// // //           <ModalFooter>
// // //             <Button color="primary" type="submit">
// // //               Submit
// // //             </Button>
// // //           </ModalFooter>
// // //         </Form>
// // //       </Modal>

// // //       {/* VIEW MODAL */}
// // //       <Modal isOpen={viewModal} toggle={() => setViewModal(false)}>
// // //         <ModalHeader toggle={() => setViewModal(false)}>
// // //           Ticket Details
// // //         </ModalHeader>
// // //         <ModalBody>
// // //           {selectedTicket && (
// // //             <div className="p-2">
// // //               <p>
// // //                 <b>Title:</b> {selectedTicket.ticketTitle}
// // //               </p>
// // //               <p>
// // //                 <b>Description:</b> {selectedTicket.description}
// // //               </p>
// // //               <p>
// // //                 <b>Patient:</b> {selectedTicket.patientId?.fullname || "N/A"}
// // //               </p>
// // //             </div>
// // //           )}
// // //         </ModalBody>
// // //       </Modal>
// // //     </Container>
// // //   );
// // // };

// // // export default PTtickethistory;

// // import React, { useState, useEffect } from "react";
// // import {
// //   Card,
// //   CardBody,
// //   Table,
// //   Spinner,
// //   Row,
// //   Col,
// //   Container,
// //   Button,
// //   Modal,
// //   ModalHeader,
// //   ModalBody,
// //   ModalFooter,
// //   Form,
// //   FormGroup,
// //   Label,
// //   Input,
// //   Badge,
// // } from "reactstrap";
// // import { Eye, Edit, Trash2, Plus } from "react-feather";
// // import axiosConfig from "../../../../axiosConfig";
// // import swal from "sweetalert";

// // const PTtickethistory = () => {
// //   const [ticketList, setTicketList] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const [categories, setCategories] = useState([]);
// //   const [subCategories, setSubCategories] = useState([]);

// //   // ================= ID DETECTION LOGIC =================
// //   const rawData = localStorage.getItem("userData");
// //   const userData = rawData ? JSON.parse(rawData) : null;

// //   // Backend se login par jo ID aati hai wo check karein
// //   const loggedInPatientId =
// //     userData?._id || userData?.id || userData?.userId || "";

// //   useEffect(() => {
// //     console.log("🔍 [INIT] Checking Auth State...");
// //     console.log("👤 [USER DATA]:", userData);
// //     console.log("🆔 [LOGGED-IN ID]:", loggedInPatientId);

// //     if (!loggedInPatientId) {
// //       console.warn("⚠️ [WARNING]: No Patient ID found in localStorage!");
// //     }

// //     fetchDropdownData();
// //     fetchAllTickets();
// //   }, []);
// //   // ======================================================

// //   const [viewModal, setViewModal] = useState(false);
// //   const [createModal, setCreateModal] = useState(false);
// //   const [editModal, setEditModal] = useState(false);
// //   const [selectedTicket, setSelectedTicket] = useState(null);

// //   const [formData, setFormData] = useState({
// //     ticketCategoryId: "",
// //     ticketSubCategoryId: "",
// //     ticketTitle: "",
// //     description: "",
// //     priority: "Low",
// //     status: "Open",
// //     image: null,
// //   });

// //   // 1. FETCH CATEGORIES (GET)
// //   const fetchDropdownData = async () => {
// //     try {
// //       console.log("📡 [GET] Fetching Categories/SubCategories...");
// //       const [catRes, subRes] = await Promise.all([
// //         axiosConfig.get("/ticket-category/getall"),
// //         axiosConfig.get("/ticket-subcategory/getall"),
// //       ]);
// //       console.log("✅ [CAT DATA]:", catRes.data.data);
// //       console.log("✅ [SUBCAT DATA]:", subRes.data.data);
// //       setCategories(catRes.data?.data || []);
// //       setSubCategories(subRes.data?.data || []);
// //     } catch (err) {
// //       console.error("❌ [ERROR] Dropdown API:", err);
// //     }
// //   };

// //   // 2. FETCH TICKETS (GET)
// //   const fetchAllTickets = async () => {
// //     setLoading(true);
// //     try {
// //       console.log("📡 [GET] Fetching All Patient Tickets...");
// //       const res = await axiosConfig.get("/patient-ticket/ticket-view-all");
// //       console.log("📋 [TICKETS LIST]:", res.data);
// //       setTicketList(res.data?.data || []);
// //     } catch (err) {
// //       console.error("❌ [ERROR] Tickets API:", err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleInputChange = (e) => {
// //     const { name, value, files } = e.target;
// //     setFormData({ ...formData, [name]: files ? files[0] : value });
// //   };

// //   // 3. CREATE TICKET (POST)
// //   const handleCreateSubmit = async (e) => {
// //     e.preventDefault();
// //     console.log("🚀 [POST] FLOW START: Create Ticket");

// //     if (!loggedInPatientId) {
// //       swal("Login Error", "Patient ID not found. Please re-login.", "error");
// //       return;
// //     }

// //     const payload = new FormData();
// //     payload.append("patientId", loggedInPatientId); // Login wali ID
// //     payload.append("ticketCategoryId", formData.ticketCategoryId);
// //     payload.append("ticketSubCategoryId", formData.ticketSubCategoryId);
// //     payload.append("ticketTitle", formData.ticketTitle);
// //     payload.append("description", formData.description);
// //     payload.append("priority", formData.priority);
// //     payload.append("status", formData.status);
// //     if (formData.image) payload.append("image", formData.image);

// //     console.log("📦 [PAYLOAD DUMP]:");
// //     for (let pair of payload.entries()) console.log(`${pair[0]}: ${pair[1]}`);

// //     try {
// //       const res = await axiosConfig.post(
// //         "/patient-ticket/ticket-create",
// //         payload,
// //       );
// //       console.log("✅ [SUCCESS] Ticket Created:", res.data);
// //       swal("Success", "Ticket Created!", "success");
// //       setCreateModal(false);
// //       fetchAllTickets();
// //       resetForm();
// //     } catch (err) {
// //       console.error("❌ [CREATE FAILED]:", err.response?.data);
// //       swal(
// //         "Error",
// //         err.response?.data?.message || "Internal Server Error",
// //         "error",
// //       );
// //     }
// //   };

// //   // 4. UPDATE TICKET (PUT)
// //   const handleUpdateSubmit = async (e) => {
// //     e.preventDefault();
// //     console.log("🚀 [PUT] Updating Ticket ID:", selectedTicket._id);

// //     const payload = new FormData();
// //     payload.append("ticketTitle", formData.ticketTitle);
// //     payload.append("description", formData.description);
// //     payload.append("priority", formData.priority);
// //     payload.append("status", formData.status);
// //     if (formData.image) payload.append("image", formData.image);

// //     try {
// //       const res = await axiosConfig.put(
// //         `/patient-ticket/ticket-update/${selectedTicket._id}`,
// //         payload,
// //       );
// //       console.log("✅ [UPDATE SUCCESS]:", res.data);
// //       swal("Updated", "Ticket Updated Successfully!", "success");
// //       setEditModal(false);
// //       fetchAllTickets();
// //     } catch (err) {
// //       console.error("❌ [UPDATE ERROR]:", err.response?.data);
// //       swal("Error", "Update Failed", "error");
// //     }
// //   };

// //   // 5. DELETE TICKET (DELETE)
// //   const deleteTicket = async (id) => {
// //     const ok = await swal({
// //       title: "Delete?",
// //       icon: "warning",
// //       buttons: ["No", "Yes"],
// //     });
// //     if (ok) {
// //       try {
// //         console.log("📡 [DELETE] Request for ID:", id);
// //         const res = await axiosConfig.delete(
// //           `/patient-ticket/ticket-delete/${id}`,
// //         );
// //         console.log("✅ [DELETE SUCCESS]:", res.data);
// //         fetchAllTickets();
// //       } catch (err) {
// //         console.error("❌ [DELETE ERROR]:", err);
// //       }
// //     }
// //   };

// //   const resetForm = () => {
// //     setFormData({
// //       ticketCategoryId: "",
// //       ticketSubCategoryId: "",
// //       ticketTitle: "",
// //       description: "",
// //       priority: "Low",
// //       status: "Open",
// //       image: null,
// //     });
// //   };

// //   return (
// //     <Container fluid className="mt-4 text-dark">
// //       <Row className="mb-3">
// //         <Col>
// //           <h3>Patient Support Center</h3>
// //         </Col>
// //         <Col className="text-right">
// //           <Button
// //             color="primary"
// //             onClick={() => {
// //               resetForm();
// //               setCreateModal(true);
// //             }}
// //           >
// //             + Raise New Ticket
// //           </Button>
// //         </Col>
// //       </Row>

// //       <Card className="shadow-sm border-0">
// //         <CardBody className="p-0">
// //           <Table hover responsive className="text-center m-0">
// //             <thead className="bg-light">
// //               <tr>
// //                 <th>#</th>
// //                 <th>Category</th>
// //                 <th>Title</th>
// //                 <th>Status</th>
// //                 <th>Action</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {loading ? (
// //                 <tr>
// //                   <td colSpan="5" className="py-5">
// //                     <Spinner color="primary" />
// //                   </td>
// //                 </tr>
// //               ) : (
// //                 ticketList.map((ticket, idx) => (
// //                   <tr key={ticket._id}>
// //                     <td>{idx + 1}</td>
// //                     <td>
// //                       {ticket.ticketCategoryId?.ticketCategory || "General"}
// //                     </td>
// //                     <td>{ticket.ticketTitle || "—"}</td>
// //                     <td>
// //                       <Badge
// //                         color={
// //                           ticket.status === "Open" ? "success" : "secondary"
// //                         }
// //                       >
// //                         {ticket.status}
// //                       </Badge>
// //                     </td>
// //                     <td>
// //                       <Eye
// //                         size={18}
// //                         className="text-success cursor-pointer mr-2"
// //                         onClick={() => {
// //                           setSelectedTicket(ticket);
// //                           setViewModal(true);
// //                         }}
// //                       />
// //                       <Edit
// //                         size={18}
// //                         className="text-primary cursor-pointer mr-2"
// //                         onClick={() => {
// //                           setSelectedTicket(ticket);
// //                           setFormData({
// //                             ticketTitle: ticket.ticketTitle,
// //                             description: ticket.description,
// //                             status: ticket.status,
// //                             priority: ticket.priority,
// //                             ticketCategoryId:
// //                               ticket.ticketCategoryId?._id ||
// //                               ticket.ticketCategoryId,
// //                             ticketSubCategoryId:
// //                               ticket.ticketSubCategoryId?._id ||
// //                               ticket.ticketSubCategoryId,
// //                           });
// //                           setEditModal(true);
// //                         }}
// //                       />
// //                       <Trash2
// //                         size={18}
// //                         className="text-danger cursor-pointer"
// //                         onClick={() => deleteTicket(ticket._id)}
// //                       />
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </Table>
// //         </CardBody>
// //       </Card>

// //       {/* CREATE / EDIT MODAL */}
// //       <Modal
// //         isOpen={createModal || editModal}
// //         toggle={() => {
// //           setCreateModal(false);
// //           setEditModal(false);
// //         }}
// //         size="lg"
// //       >
// //         <ModalHeader
// //           toggle={() => {
// //             setCreateModal(false);
// //             setEditModal(false);
// //           }}
// //         >
// //           {editModal ? "Edit Ticket" : "Submit New Ticket"}
// //         </ModalHeader>
// //         <Form onSubmit={editModal ? handleUpdateSubmit : handleCreateSubmit}>
// //           <ModalBody>
// //             <Row>
// //               <Col md="12" className="mb-3">
// //                 <Badge color="light-primary" className="p-1">
// //                   User ID: {loggedInPatientId || "Not Logged In"}
// //                 </Badge>
// //               </Col>
// //               <Col md="6">
// //                 <FormGroup>
// //                   <Label>Category</Label>
// //                   <Input
// //                     type="select"
// //                     required
// //                     name="ticketCategoryId"
// //                     value={formData.ticketCategoryId}
// //                     onChange={handleInputChange}
// //                   >
// //                     <option value="">--Select--</option>
// //                     {categories.map((c) => (
// //                       <option key={c._id} value={c._id}>
// //                         {c.ticketCategory}
// //                       </option>
// //                     ))}
// //                   </Input>
// //                 </FormGroup>
// //               </Col>
// //               <Col md="6">
// //                 <FormGroup>
// //                   <Label>SubCategory</Label>
// //                   <Input
// //                     type="select"
// //                     required
// //                     name="ticketSubCategoryId"
// //                     value={formData.ticketSubCategoryId}
// //                     onChange={handleInputChange}
// //                   >
// //                     <option value="">--Select--</option>
// //                     {subCategories.map((s) => (
// //                       <option key={s._id} value={s._id}>
// //                         {s.ticketSubCategory || s.adminTicketSubCategory}
// //                       </option>
// //                     ))}
// //                   </Input>
// //                 </FormGroup>
// //               </Col>
// //               <Col md="12">
// //                 <FormGroup>
// //                   <Label>Subject / Title</Label>
// //                   <Input
// //                     required
// //                     name="ticketTitle"
// //                     value={formData.ticketTitle}
// //                     onChange={handleInputChange}
// //                     placeholder="What is the issue about?"
// //                   />
// //                 </FormGroup>
// //               </Col>
// //               <Col md="12">
// //                 <FormGroup>
// //                   <Label>Detailed Description</Label>
// //                   <Input
// //                     type="textarea"
// //                     name="description"
// //                     value={formData.description}
// //                     onChange={handleInputChange}
// //                     rows="4"
// //                   />
// //                 </FormGroup>
// //               </Col>
// //               <Col md="6">
// //                 <FormGroup>
// //                   <Label>Priority</Label>
// //                   <Input
// //                     type="select"
// //                     name="priority"
// //                     value={formData.priority}
// //                     onChange={handleInputChange}
// //                   >
// //                     <option>Low</option>
// //                     <option>Medium</option>
// //                     <option>High</option>
// //                   </Input>
// //                 </FormGroup>
// //               </Col>
// //               <Col md="6">
// //                 <FormGroup>
// //                   <Label>Status</Label>
// //                   <Input
// //                     type="select"
// //                     name="status"
// //                     value={formData.status}
// //                     onChange={handleInputChange}
// //                   >
// //                     <option>Open</option>
// //                     <option>Close</option>
// //                     <option>Complete</option>
// //                     <option>Reject</option>
// //                   </Input>
// //                 </FormGroup>
// //               </Col>
// //               <Col md="12">
// //                 <FormGroup>
// //                   <Label>Attach Proof (Image)</Label>
// //                   <Input
// //                     type="file"
// //                     name="image"
// //                     onChange={handleInputChange}
// //                   />
// //                 </FormGroup>
// //               </Col>
// //             </Row>
// //           </ModalBody>
// //           <ModalFooter>
// //             <Button color="primary" type="submit" className="px-4">
// //               {editModal ? "Update Ticket" : "Send Ticket"}
// //             </Button>
// //           </ModalFooter>
// //         </Form>
// //       </Modal>

// //       {/* VIEW MODAL */}
// //       <Modal isOpen={viewModal} toggle={() => setViewModal(false)}>
// //         <ModalHeader toggle={() => setViewModal(false)}>
// //           Ticket Information
// //         </ModalHeader>
// //         <ModalBody>
// //           {selectedTicket && (
// //             <div className="p-2">
// //               <h5 className="text-primary">{selectedTicket.ticketTitle}</h5>
// //               <hr />
// //               <p>
// //                 <b>Description:</b> {selectedTicket.description}
// //               </p>
// //               <p>
// //                 <b>Status:</b>{" "}
// //                 <Badge color="success">{selectedTicket.status}</Badge>
// //               </p>
// //               <p>
// //                 <b>Priority:</b> {selectedTicket.priority}
// //               </p>
// //               {selectedTicket.image && (
// //                 <div className="text-center mt-3">
// //                   <img
// //                     src={`https://node.rxchartsquare.com/Images/${selectedTicket.image}`}
// //                     width="100%"
// //                     alt="proof"
// //                     className="rounded border"
// //                   />
// //                 </div>
// //               )}
// //             </div>
// //           )}
// //         </ModalBody>
// //       </Modal>
// //     </Container>
// //   );
// // };

// // export default PTtickethistory;

// import React, { useState, useEffect } from "react";
// import {
//   Card,
//   CardBody,
//   Table,
//   Spinner,
//   Row,
//   Col,
//   Container,
//   Button,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   ModalFooter,
//   Form,
//   FormGroup,
//   Label,
//   Input,
//   Badge,
// } from "reactstrap";
// import { Eye, Edit, Trash2, Plus } from "react-feather";
// import axiosConfig from "../../../../axiosConfig";
// import swal from "sweetalert";

// const PTtickethistory = () => {
//   const [ticketList, setTicketList] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [categories, setCategories] = useState([]);
//   const [allSubCategories, setAllSubCategories] = useState([]);
//   const [filteredSubCategories, setFilteredSubCategories] = useState([]);

//   // ================= AUTH LOGIC =================
//   const userData = JSON.parse(localStorage.getItem("userData") || "{}");
//   const loggedInPatientId = userData?._id || "";

//   // ================= MODAL STATES =================
//   const [viewModal, setViewModal] = useState(false);
//   const [createModal, setCreateModal] = useState(false);
//   const [editModal, setEditModal] = useState(false);
//   const [selectedTicket, setSelectedTicket] = useState(null);

//   const [formData, setFormData] = useState({
//     patientId: loggedInPatientId,
//     ticketCategoryId: "",
//     ticketSubCategoryId: "",
//     orderId: "",
//     dateOfOrder: "",
//     concernName: "",
//     image: null,
//     description: "",
//     priority: "Low",
//     status: "Open",
//   });

//   useEffect(() => {
//     console.log("🛠️ Panel Initialized. Patient ID:", loggedInPatientId);
//     fetchDropdownData();
//     fetchAllTickets();
//   }, [loggedInPatientId]);

//   // 1. FETCH ALL DROPDOWNS
//   const fetchDropdownData = async () => {
//     try {
//       console.log("📡 [GET] Fetching Dropdowns...");
//       const [catRes, subRes] = await Promise.all([
//         axiosConfig.get("/ticket-category/getall"),
//         axiosConfig.get("/ticket-subcategory/getall"),
//       ]);

//       console.log("✅ Categories:", catRes.data.data);
//       console.log("✅ SubCategories Raw:", subRes.data.data);

//       setCategories(catRes.data?.data || []);
//       setAllSubCategories(subRes.data?.data || []);
//     } catch (err) {
//       console.error("❌ Dropdown Error:", err);
//     }
//   };

//   // 2. FETCH TICKETS LIST
//   const fetchAllTickets = async () => {
//     setLoading(true);
//     try {
//       console.log("📡 [GET] Fetching Tickets...");
//       const res = await axiosConfig.get("/patient-ticket/ticket-view-all");
//       console.log("📋 Tickets List:", res.data.data);
//       setTicketList(res.data?.data || []);
//     } catch (err) {
//       console.error("❌ Fetch Tickets Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 3. CATEGORY SELECT LOGIC (Fixed SubCategory Visibility)
//   const handleCategoryChange = (e) => {
//     const catId = e.target.value;
//     console.log("🔍 Selected Category ID:", catId);
//     setFormData({
//       ...formData,
//       ticketCategoryId: catId,
//       ticketSubCategoryId: "",
//     });

//     // Flexible Filter: Checks for multiple possible backend keys
//     const filtered = allSubCategories.filter((sub) => {
//       const parentId =
//         sub.ticketCategoryId?._id ||
//         sub.ticketCategoryId ||
//         sub.AdminTicketCategoryId?._id ||
//         sub.AdminTicketCategoryId;
//       return parentId === catId;
//     });

//     console.log("🎯 Filtered SubCategories:", filtered);
//     setFilteredSubCategories(filtered);
//   };

//   const handleInputChange = (e) => {
//     const { name, value, files } = e.target;
//     setFormData({ ...formData, [name]: files ? files[0] : value });
//   };

//   // 4. CREATE TICKET (POST)
//   const handleCreateSubmit = async (e) => {
//     e.preventDefault();
//     console.log("🚀 [POST] Creating Ticket...");

//     const data = new FormData();
//     data.append("patientId", loggedInPatientId);
//     data.append("ticketCategoryId", formData.ticketCategoryId);
//     data.append("ticketSubCategoryId", formData.ticketSubCategoryId);
//     data.append("orderId", formData.orderId);
//     data.append("dateOfOrder", formData.dateOfOrder);
//     data.append("concernName", formData.concernName);
//     data.append("description", formData.description);
//     data.append("priority", formData.priority);
//     data.append("status", formData.status);
//     if (formData.image) data.append("image", formData.image);

//     try {
//       const res = await axiosConfig.post("/patient-ticket/ticket-create", data);
//       console.log("✅ Create Success:", res.data);
//       swal("Success", "Ticket Created!", "success");
//       setCreateModal(false);
//       fetchAllTickets();
//       resetForm();
//     } catch (err) {
//       console.error("❌ Create Error:", err.response?.data);
//       swal("Error", err.response?.data?.message || "Failed", "error");
//     }
//   };

//   // 5. UPDATE TICKET (PUT)
//   const handleUpdateSubmit = async (e) => {
//     e.preventDefault();
//     console.log("🚀 [PUT] Updating Ticket:", selectedTicket._id);

//     const data = new FormData();
//     data.append("orderId", formData.orderId);
//     data.append("dateOfOrder", formData.dateOfOrder);
//     data.append("concernName", formData.concernName);
//     data.append("description", formData.description);
//     data.append("priority", formData.priority);
//     data.append("status", formData.status);
//     if (formData.image) data.append("image", formData.image);

//     try {
//       await axiosConfig.put(
//         `/patient-ticket/ticket-update/${selectedTicket._id}`,
//         data,
//       );
//       swal("Updated", "Ticket Updated Successfully", "success");
//       setEditModal(false);
//       fetchAllTickets();
//     } catch (err) {
//       swal("Error", "Update Failed", "error");
//     }
//   };

//   // UI Helpers
//   const resetForm = () => {
//     setFormData({
//       patientId: loggedInPatientId,
//       ticketCategoryId: "",
//       ticketSubCategoryId: "",
//       orderId: "",
//       dateOfOrder: "",
//       concernName: "",
//       description: "",
//       priority: "Low",
//       status: "Open",
//       image: null,
//     });
//     setFilteredSubCategories([]);
//   };

//   const getPriorityBadge = (prio) => {
//     let color = "secondary";
//     if (prio === "High") color = "danger";
//     if (prio === "Medium") color = "warning";
//     if (prio === "Low") color = "info";
//     // text-white explicitly added for visibility
//     return (
//       <Badge color={color} className="text-white px-2 py-1">
//         {prio}
//       </Badge>
//     );
//   };

//   return (
//     <Container fluid className="mt-4">
//       <Row className="mb-3">
//         <Col>
//           <h3>Patient Support Center</h3>
//         </Col>
//         <Col className="text-right">
//           <Button
//             color="primary"
//             onClick={() => {
//               resetForm();
//               setCreateModal(true);
//             }}
//           >
//             + Raise Ticket
//           </Button>
//         </Col>
//       </Row>

//       <Card className="shadow-sm">
//         <CardBody className="p-0">
//           <Table hover responsive className="text-center m-0">
//             <thead className="bg-light">
//               <tr>
//                 <th>#</th>
//                 <th>Category</th>
//                 <th>Concern</th>
//                 <th>Priority</th>
//                 <th>Status</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan="6">
//                     <Spinner color="primary" />
//                   </td>
//                 </tr>
//               ) : (
//                 ticketList.map((ticket, idx) => (
//                   <tr key={ticket._id}>
//                     <td>{idx + 1}</td>
//                     <td>
//                       {ticket.ticketCategoryId?.ticketCategory ||
//                         categories.find(
//                           (c) => c._id === ticket.ticketCategoryId,
//                         )?.ticketCategory ||
//                         "General"}
//                     </td>
//                     <td>{ticket.concernName || ticket.ticketTitle}</td>
//                     <td>{getPriorityBadge(ticket.priority)}</td>
//                     <td>
//                       <Badge
//                         color={ticket.status === "Open" ? "success" : "dark"}
//                       >
//                         {ticket.status}
//                       </Badge>
//                     </td>
//                     <td>
//                       <Eye
//                         size={18}
//                         className="text-success cursor-pointer mr-2"
//                         onClick={() => {
//                           setSelectedTicket(ticket);
//                           setViewModal(true);
//                         }}
//                       />
//                       <Edit
//                         size={18}
//                         className="text-primary cursor-pointer mr-2"
//                         onClick={() => {
//                           setSelectedTicket(ticket);
//                           setFormData({
//                             ...formData,
//                             concernName:
//                               ticket.concernName || ticket.ticketTitle,
//                             description: ticket.description,
//                             priority: ticket.priority,
//                             status: ticket.status,
//                             orderId: ticket.orderId || "",
//                             dateOfOrder: ticket.dateOfOrder
//                               ? ticket.dateOfOrder.split("T")[0]
//                               : "",
//                           });
//                           setEditModal(true);
//                         }}
//                       />
//                       <Trash2
//                         size={18}
//                         className="text-danger cursor-pointer"
//                         onClick={async () => {
//                           const ok = await swal({
//                             title: "Delete?",
//                             icon: "warning",
//                             buttons: ["No", "Yes"],
//                           });
//                           if (ok) {
//                             await axiosConfig.delete(
//                               `/patient-ticket/ticket-delete/${ticket._id}`,
//                             );
//                             fetchAllTickets();
//                           }
//                         }}
//                       />
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </Table>
//         </CardBody>
//       </Card>

//       {/* MODAL FOR CREATE/EDIT */}
//       <Modal
//         isOpen={createModal || editModal}
//         toggle={() => {
//           setCreateModal(false);
//           setEditModal(false);
//         }}
//         size="lg"
//       >
//         <ModalHeader>{editModal ? "Edit Ticket" : "Raise Ticket"}</ModalHeader>
//         <Form onSubmit={editModal ? handleUpdateSubmit : handleCreateSubmit}>
//           <ModalBody>
//             <Row>
//               <Col md="12" className="mb-2">
//                 <Badge color="light-secondary">
//                   Logged Patient ID: {loggedInPatientId}
//                 </Badge>
//               </Col>
//               {!editModal && (
//                 <>
//                   <Col md="6">
//                     <FormGroup>
//                       <Label>Category</Label>
//                       <Input
//                         type="select"
//                         required
//                         name="ticketCategoryId"
//                         value={formData.ticketCategoryId}
//                         onChange={handleCategoryChange}
//                       >
//                         <option value="">--Select Category--</option>
//                         {categories.map((c) => (
//                           <option key={c._id} value={c._id}>
//                             {c.ticketCategory}
//                           </option>
//                         ))}
//                       </Input>
//                     </FormGroup>
//                   </Col>
//                   <Col md="6">
//                     <FormGroup>
//                       <Label>SubCategory</Label>
//                       <Input
//                         type="select"
//                         required
//                         name="ticketSubCategoryId"
//                         value={formData.ticketSubCategoryId}
//                         onChange={handleInputChange}
//                       >
//                         <option value="">--Select SubCategory--</option>
//                         {filteredSubCategories.map((s) => (
//                           <option key={s._id} value={s._id}>
//                             {s.ticketSubCategory || s.adminTicketSubCategory}
//                           </option>
//                         ))}
//                       </Input>
//                     </FormGroup>
//                   </Col>
//                 </>
//               )}
//               <Col md="6">
//                 <FormGroup>
//                   <Label>Concern Name</Label>
//                   <Input
//                     required
//                     name="concernName"
//                     value={formData.concernName}
//                     onChange={handleInputChange}
//                   />
//                 </FormGroup>
//               </Col>
//               <Col md="6">
//                 <FormGroup>
//                   <Label>Order ID</Label>
//                   <Input
//                     name="orderId"
//                     value={formData.orderId}
//                     onChange={handleInputChange}
//                   />
//                 </FormGroup>
//               </Col>
//               <Col md="6">
//                 <FormGroup>
//                   <Label>Date of Order</Label>
//                   <Input
//                     type="date"
//                     name="dateOfOrder"
//                     value={formData.dateOfOrder}
//                     onChange={handleInputChange}
//                   />
//                 </FormGroup>
//               </Col>
//               <Col md="3">
//                 <FormGroup>
//                   <Label>Priority</Label>
//                   <Input
//                     type="select"
//                     name="priority"
//                     value={formData.priority}
//                     onChange={handleInputChange}
//                   >
//                     <option>Low</option>
//                     <option>Medium</option>
//                     <option>High</option>
//                   </Input>
//                 </FormGroup>
//               </Col>
//               <Col md="3">
//                 <FormGroup>
//                   <Label>Status</Label>
//                   <Input
//                     type="select"
//                     name="status"
//                     value={formData.status}
//                     onChange={handleInputChange}
//                   >
//                     <option>Open</option>
//                     <option>Close</option>
//                     <option>Complete</option>
//                     <option>Reject</option>
//                   </Input>
//                 </FormGroup>
//               </Col>
//               <Col md="12">
//                 <FormGroup>
//                   <Label>Description</Label>
//                   <Input
//                     type="textarea"
//                     required
//                     name="description"
//                     value={formData.description}
//                     onChange={handleInputChange}
//                     rows="3"
//                   />
//                 </FormGroup>
//               </Col>
//               <Col md="12">
//                 <FormGroup>
//                   <Label>Attachment</Label>
//                   <Input
//                     type="file"
//                     name="image"
//                     onChange={handleInputChange}
//                   />
//                 </FormGroup>
//               </Col>
//             </Row>
//           </ModalBody>
//           <ModalFooter>
//             <Button color="primary" type="submit">
//               Submit
//             </Button>
//           </ModalFooter>
//         </Form>
//       </Modal>

//       {/* VIEW MODAL */}
//       <Modal isOpen={viewModal} toggle={() => setViewModal(false)}>
//         <ModalHeader toggle={() => setViewModal(false)}>
//           Ticket Details
//         </ModalHeader>
//         <ModalBody>
//           {selectedTicket && (
//             <div className="p-2">
//               <h5 className="text-primary">
//                 {selectedTicket.concernName || selectedTicket.ticketTitle}
//               </h5>
//               <hr />
//               <p>
//                 <b>Description:</b> {selectedTicket.description}
//               </p>
//               <p>
//                 <b>Status:</b>{" "}
//                 <Badge color="success">{selectedTicket.status}</Badge>
//               </p>
//               {selectedTicket.image && (
//                 <img
//                   src={`https://node.rxchartsquare.com/Images/${selectedTicket.image}`}
//                   width="100%"
//                   className="rounded"
//                   alt="img"
//                 />
//               )}
//             </div>
//           )}
//         </ModalBody>
//       </Modal>
//     </Container>
//   );
// };

// export default PTtickethistory;

import React, { useState, useEffect } from "react";
import {
  Card,
  CardBody,
  Table,
  Spinner,
  Row,
  Col,
  Container,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  Badge,
} from "reactstrap";
import { Eye, Edit, Trash2, Plus } from "react-feather";
import axiosConfig from "../../../../axiosConfig";
import swal from "sweetalert";

const PatientTicketCategory = () => {
  const [ticketList, setTicketList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [allSubCategories, setAllSubCategories] = useState([]);
  const [filteredSubCategories, setFilteredSubCategories] = useState([]);

  // ================= AUTH LOGIC =================
  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const loggedInPatientId = userData?._id || "";

  // ================= MODAL STATES =================
  const [viewModal, setViewModal] = useState(false);
  const [createModal, setCreateModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const [formData, setFormData] = useState({
    patientId: loggedInPatientId,
    ticketCategoryId: "",
    ticketSubCategoryId: "",
    orderId: "",
    dateOfOrder: "",
    concernName: "",
    ticketTitle: "", // Added as per your successful JSON test
    image: null,
    description: "",
    priority: "Low",
    status: "Open",
  });

  useEffect(() => {
    fetchDropdownData();
    fetchAllTickets();
  }, [loggedInPatientId]);

  // 1. FETCH ALL DROPDOWNS
  const fetchDropdownData = async () => {
    try {
      const [catRes, subRes] = await Promise.all([
        axiosConfig.get("/ticket-category/getall"),
        axiosConfig.get("/ticket-subcategory/getall"),
      ]);
      setCategories(catRes.data?.data || []);
      setAllSubCategories(subRes.data?.data || []);
      console.log(
        "✅ Dropdowns Loaded. Total SubCategories:",
        subRes.data?.data?.length,
      );
    } catch (err) {
      console.error("❌ Dropdown Error:", err);
    }
  };

  // 2. FETCH TICKETS LIST
  const fetchAllTickets = async () => {
    setLoading(true);
    try {
      const res = await axiosConfig.get("/patient-ticket/ticket-view-all");
      setTicketList(res.data?.data || []);
    } catch (err) {
      console.error("❌ Fetch Tickets Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 3. CATEGORY SELECT & SUB-CATEGORY FILTERING (Fixed Logic)
  const handleCategoryChange = (e) => {
    const catId = e.target.value;
    console.log("🔍 Category Selected ID:", catId);

    setFormData({
      ...formData,
      ticketCategoryId: catId,
      ticketSubCategoryId: "",
    });

    // Strong filtering logic to handle objects and strings
    const filtered = allSubCategories.filter((sub) => {
      // Backend keys check (Checking all possible variants)
      const subCatId =
        sub.ticketCategoryId?._id ||
        sub.ticketCategoryId ||
        sub.AdminTicketCategoryId?._id ||
        sub.AdminTicketCategoryId;
      return String(subCatId) === String(catId);
    });

    console.log("🎯 Found Filtered SubCategories:", filtered);
    setFilteredSubCategories(filtered);
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  // 4. CREATE TICKET (POST)
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    console.log("🚀 [POST] Submitting Ticket...");

    const data = new FormData();
    data.append("patientId", loggedInPatientId);
    data.append("ticketCategoryId", formData.ticketCategoryId);
    data.append("ticketSubCategoryId", formData.ticketSubCategoryId);
    data.append("orderId", formData.orderId);
    data.append("dateOfOrder", formData.dateOfOrder);
    data.append("concernName", formData.concernName);
    data.append("ticketTitle", formData.concernName); // Sending concernName as title too
    data.append("description", formData.description);
    data.append("priority", formData.priority);
    data.append("status", formData.status);
    if (formData.image) data.append("image", formData.image);

    try {
      const res = await axiosConfig.post("/patient-ticket/ticket-create", data);
      console.log("✅ Create Success Response:", res.data);
      swal("Success", "Ticket Created!", "success");
      setCreateModal(false);
      fetchAllTickets();
      resetForm();
    } catch (err) {
      console.error("❌ Create Error Detail:", err.response?.data);
      swal("Error", err.response?.data?.message || "Failed", "error");
    }
  };

  // 5. UPDATE TICKET (PUT)
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("orderId", formData.orderId);
    data.append("dateOfOrder", formData.dateOfOrder);
    data.append("concernName", formData.concernName);
    data.append("ticketTitle", formData.concernName);
    data.append("description", formData.description);
    data.append("priority", formData.priority);
    data.append("status", formData.status);
    if (formData.image) data.append("image", formData.image);

    try {
      await axiosConfig.put(
        `/patient-ticket/ticket-update/${selectedTicket._id}`,
        data,
      );
      swal("Updated", "Ticket Updated Successfully", "success");
      setEditModal(false);
      fetchAllTickets();
    } catch (err) {
      swal("Error", "Update Failed", "error");
    }
  };

  // Helper: Get Priority Badge (Yellow color removed)
  const getPriorityBadge = (prio) => {
    let color = "secondary";
    if (prio === "High") color = "danger";
    if (prio === "Medium") color = "dark"; // Yellow (warning) ki jagah Dark use kiya
    if (prio === "Low") color = "info";
    return (
      <Badge color={color} className="px-2 py-1 text-white">
        {prio}
      </Badge>
    );
  };

  const resetForm = () => {
    setFormData({
      patientId: loggedInPatientId,
      ticketCategoryId: "",
      ticketSubCategoryId: "",
      orderId: "",
      dateOfOrder: "",
      concernName: "",
      description: "",
      priority: "Low",
      status: "Open",
      image: null,
    });
    setFilteredSubCategories([]);
  };

  return (
    <Container fluid className="mt-4">
      <Row className="mb-3">
        <Col>
          <h3>Patient Support Center</h3>
        </Col>
        <Col className="text-right">
          <Button
            color="primary"
            onClick={() => {
              resetForm();
              setCreateModal(true);
            }}
          >
            + Raise New Ticket
          </Button>
        </Col>
      </Row>

      <Card className="shadow-sm border-0">
        <CardBody className="p-0">
          <Table hover responsive className="text-center m-0">
            <thead className="bg-light">
              <tr>
                <th>#</th>
                <th>Category</th>
                <th>Concern</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">
                    <Spinner color="primary" />
                  </td>
                </tr>
              ) : (
                ticketList.map((ticket, idx) => (
                  <tr key={ticket._id}>
                    <td>{idx + 1}</td>
                    <td>
                      {ticket.ticketCategoryId?.ticketCategory ||
                        categories.find(
                          (c) => c._id === ticket.ticketCategoryId,
                        )?.ticketCategory ||
                        "N/A"}
                    </td>
                    <td>{ticket.concernName || ticket.ticketTitle}</td>
                    <td>{getPriorityBadge(ticket.priority)}</td>
                    <td>
                      <Badge
                        color={
                          ticket.status === "Open" ? "success" : "secondary"
                        }
                      >
                        {ticket.status}
                      </Badge>
                    </td>
                    <td>
                      <Eye
                        size={18}
                        className="text-success cursor-pointer mr-2"
                        onClick={() => {
                          setSelectedTicket(ticket);
                          setViewModal(true);
                        }}
                      />
                      <Edit
                        size={18}
                        className="text-primary cursor-pointer mr-2"
                        onClick={() => {
                          setSelectedTicket(ticket);
                          setFormData({
                            ...formData,
                            concernName:
                              ticket.concernName || ticket.ticketTitle,
                            description: ticket.description,
                            priority: ticket.priority,
                            status: ticket.status,
                            orderId: ticket.orderId || "",
                            dateOfOrder: ticket.dateOfOrder
                              ? ticket.dateOfOrder.split("T")[0]
                              : "",
                          });
                          setEditModal(true);
                        }}
                      />
                      <Trash2
                        size={18}
                        className="text-danger cursor-pointer"
                        onClick={async () => {
                          const ok = await swal({
                            title: "Delete?",
                            icon: "warning",
                            buttons: ["No", "Yes"],
                          });
                          if (ok) {
                            await axiosConfig.delete(
                              `/patient-ticket/ticket-delete/${ticket._id}`,
                            );
                            fetchAllTickets();
                          }
                        }}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </CardBody>
      </Card>

      {/* MODAL FOR CREATE / EDIT */}
      <Modal
        isOpen={createModal || editModal}
        toggle={() => {
          setCreateModal(false);
          setEditModal(false);
        }}
        size="lg"
      >
        <ModalHeader
          toggle={() => {
            setCreateModal(false);
            setEditModal(false);
          }}
        >
          {editModal ? "Update Ticket" : "Submit Ticket"}
        </ModalHeader>
        <Form onSubmit={editModal ? handleUpdateSubmit : handleCreateSubmit}>
          <ModalBody>
            <Row>
              <Col md="12" className="mb-2">
                <Badge color="light-info">User ID: {loggedInPatientId}</Badge>
              </Col>
              {!editModal && (
                <>
                  <Col md="6">
                    <FormGroup>
                      <Label>Ticket Category</Label>
                      <Input
                        type="select"
                        required
                        name="ticketCategoryId"
                        value={formData.ticketCategoryId}
                        onChange={handleCategoryChange}
                      >
                        <option value="">--Select Category--</option>
                        {categories.map((c) => (
                          <option key={c._id} value={c._id}>
                            {c.ticketCategory}
                          </option>
                        ))}
                      </Input>
                    </FormGroup>
                  </Col>
                  <Col md="6">
                    <FormGroup>
                      <Label>Ticket Sub-Category</Label>
                      <Input
                        type="select"
                        required
                        name="ticketSubCategoryId"
                        value={formData.ticketSubCategoryId}
                        onChange={handleInputChange}
                      >
                        <option value="">--Select Sub-Category--</option>
                        {filteredSubCategories.length > 0 ? (
                          filteredSubCategories.map((s) => (
                            <option key={s._id} value={s._id}>
                              {s.ticketSubCategory || s.adminTicketSubCategory}
                            </option>
                          ))
                        ) : (
                          <option disabled>No Sub-Categories found</option>
                        )}
                      </Input>
                    </FormGroup>
                  </Col>
                </>
              )}
              <Col md="6">
                <FormGroup>
                  <Label>Concern Name / Title</Label>
                  <Input
                    required
                    name="concernName"
                    value={formData.concernName}
                    onChange={handleInputChange}
                  />
                </FormGroup>
              </Col>
              <Col md="6">
                <FormGroup>
                  <Label>Order ID</Label>
                  <Input
                    name="orderId"
                    value={formData.orderId}
                    onChange={handleInputChange}
                  />
                </FormGroup>
              </Col>
              <Col md="6">
                <FormGroup>
                  <Label>Date of Order</Label>
                  <Input
                    type="date"
                    name="dateOfOrder"
                    value={formData.dateOfOrder}
                    onChange={handleInputChange}
                  />
                </FormGroup>
              </Col>
              <Col md="3">
                <FormGroup>
                  <Label>Priority</Label>
                  <Input
                    type="select"
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </Input>
                </FormGroup>
              </Col>
              <Col md="3">
                <FormGroup>
                  <Label>Status</Label>
                  <Input
                    type="select"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option>Open</option>
                    <option>Close</option>
                    <option>Complete</option>
                    <option>Reject</option>
                  </Input>
                </FormGroup>
              </Col>
              <Col md="12">
                <FormGroup>
                  <Label>Description</Label>
                  <Input
                    type="textarea"
                    required
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                  />
                </FormGroup>
              </Col>
              <Col md="12">
                <FormGroup>
                  <Label>Image Attachment</Label>
                  <Input
                    type="file"
                    name="image"
                    onChange={handleInputChange}
                  />
                </FormGroup>
              </Col>
            </Row>
          </ModalBody>
          <ModalFooter>
            <Button color="primary" type="submit" className="px-5">
              {editModal ? "Update Ticket" : "Submit Ticket"}
            </Button>
          </ModalFooter>
        </Form>
      </Modal>

      {/* VIEW MODAL */}
      <Modal isOpen={viewModal} toggle={() => setViewModal(false)}>
        <ModalHeader toggle={() => setViewModal(false)}>Overview</ModalHeader>
        <ModalBody>
          {selectedTicket && (
            <div className="p-2">
              <h5 className="text-primary">
                {selectedTicket.concernName || selectedTicket.ticketTitle}
              </h5>
              <hr />
              <p>
                <b>Description:</b> {selectedTicket.description}
              </p>
              <p>
                <b>Status:</b> {selectedTicket.status}
              </p>
              {selectedTicket.image && (
                <img
                  src={`https://node.rxchartsquare.com/Images/${selectedTicket.image}`}
                  width="100%"
                  alt="img"
                  className="rounded shadow"
                />
              )}
            </div>
          )}
        </ModalBody>
      </Modal>
    </Container>
  );
};

export default PatientTicketCategory;