import React, { useState, useEffect, useRef } from "react";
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
  Input,
} from "reactstrap";
import { MessageSquare, Eye } from "react-feather";
import axiosConfig from "../../../axiosConfig";
import swal from "sweetalert";

const PatientTicketHistory = () => {
  const [ticketList, setTicketList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [chatModal, setChatModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [chatData, setChatData] = useState({ messages: [] });
  const [newMessage, setNewMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  const getPatientId = () => {
    const rawData = localStorage.getItem("userData");
    if (rawData) {
      try {
        return JSON.parse(rawData)._id;
      } catch (e) {
        return null;
      }
    }
    return null;
  };

  const patientId = getPatientId();

  const scrollToBottom = () => {
    if (chatEndRef.current)
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (patientId) fetchPatientTickets();
  }, [patientId]);

  const fetchPatientTickets = async () => {
    setLoading(true);
    try {
      const res = await axiosConfig.get(
        `/patient-ticket/ticket-get-by-patient/${patientId}`,
      );
      setTicketList(res.data?.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchChats = async (ticketId) => {
    setChatLoading(true);
    try {
      const res = await axiosConfig.get(
        `/patient-conversation/get-by-patient/${patientId}`,
      );
      const allConvs = res.data?.data || [];
      // JSON के अनुसार _id ही ticketId का काम कर रहा है
      const selectedConv = allConvs.find(
        (c) => c._id === ticketId || c.ticketId === ticketId,
      );
      setChatData(selectedConv || { messages: [] });
      setTimeout(scrollToBottom, 100);
    } catch (err) {
      setChatData({ messages: [] });
    } finally {
      setChatLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedTicket) return;
    const payload = {
      adminId:
        selectedTicket.adminId?._id ||
        selectedTicket.adminId ||
        "6686383687355f34046420e1",
      patientId: patientId,
      ticketId: selectedTicket._id,
      senderType: "patient",
      message: newMessage,
    };
    try {
      await axiosConfig.post("/patient-conversation/send", payload);
      setNewMessage("");
      fetchChats(selectedTicket._id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container fluid className="mt-4 text-dark">
      <Row className="mb-3">
        <Col>
          <h3 className="font-weight-bold border-bottom pb-2">
            Patient Ticket History
          </h3>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm mt-3">
        <CardBody className="p-0">
          <div className="table-responsive">
            <Table hover className="text-center align-middle m-0 text-dark">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Ticket ID</th>
                  <th className="text-left">Description</th>
                  <th>Status</th>
                  <th>Chat</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="py-5">
                      <Spinner size="sm" /> Loading...
                    </td>
                  </tr>
                ) : ticketList.length > 0 ? (
                  ticketList.map((ticket, index) => (
                    <tr key={ticket._id} className="border-bottom">
                      <td>{index + 1}</td>
                      <td>
                        {ticket._id
                          ?.substring(ticket._id.length - 8)
                          .toUpperCase()}
                      </td>
                      <td className="text-left">
                        {ticket.ticketTitle || ticket.description}
                      </td>
                      <td>{ticket.status}</td>
                      <td>
                        <Button
                          color="link"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setChatModal(true);
                            fetchChats(ticket._id);
                          }}
                        >
                          <MessageSquare size={20} className="text-primary" />
                        </Button>
                      </td>
                      <td>
                        <Button
                          color="link"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setViewModal(true);
                          }}
                        >
                          <Eye size={20} className="text-success" />
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-5 text-muted">
                      No tickets found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>

      {/* CHAT MODAL */}
      <Modal
        isOpen={chatModal}
        toggle={() => setChatModal(!chatModal)}
        centered
        size="md"
      >
        <ModalHeader toggle={() => setChatModal(!chatModal)}>
          Conversation
        </ModalHeader>
        <ModalBody className="p-0">
          <div className="d-flex flex-column" style={{ height: "450px" }}>
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "15px",
                backgroundColor: "#f8f9fa",
              }}
            >
              {chatLoading ? (
                <div className="text-center mt-5">
                  <Spinner size="sm" />
                </div>
              ) : chatData?.messages?.length > 0 ? (
                chatData.messages
                  // --- सुधार: सिर्फ वही मैसेज दिखाएँ जिनमें टेक्स्ट (message) है ---
                  .filter((m) => m.message && m.message.trim() !== "")
                  .map((m, i) => (
                    <div
                      key={i}
                      style={{
                        textAlign:
                          m.senderType === "patient" ? "right" : "left",
                        marginBottom: "10px",
                      }}
                    >
                      <span
                        style={{
                          background:
                            m.senderType === "patient" ? "#007bff" : "#e9ecef",
                          color: m.senderType === "patient" ? "#fff" : "#000",
                          padding: "8px 12px",
                          borderRadius: "10px",
                          display: "inline-block",
                          maxWidth: "80%",
                          fontSize: "14px",
                        }}
                      >
                        {m.message}
                      </span>
                    </div>
                  ))
              ) : (
                <div className="text-center text-muted mt-5">
                  No messages yet.
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <div className="p-3 bg-white border-top d-flex">
              <Input
                placeholder="Type message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <Button
                color="primary"
                className="ml-2"
                onClick={handleSendMessage}
              >
                Send
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>

      {/* VIEW MODAL */}
      <Modal
        isOpen={viewModal}
        toggle={() => setViewModal(!viewModal)}
        centered
      >
        <ModalHeader toggle={() => setViewModal(!viewModal)}>
          Ticket Info
        </ModalHeader>
        <ModalBody>
          {selectedTicket && (
            <div className="p-2">
              <p>
                <b>Full ID:</b> {selectedTicket._id}
              </p>
              <p>
                <b>Status:</b> {selectedTicket.status}
              </p>
              <p>
                <b>Description:</b> {selectedTicket.description}
              </p>
            </div>
          )}
        </ModalBody>
      </Modal>
    </Container>
  );
};

export default PatientTicketHistory;
