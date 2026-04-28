import React, { useEffect, useState, useRef } from "react";
import { Card, CardBody, Input, Button, Spinner } from "reactstrap";
import axiosConfig from "../../../axiosConfig";
import swal from "sweetalert";

const PatientTIcketMessage = ({ ticketId, patientId, adminId }) => {
  const [loading, setLoading] = useState(false);
  const [chatList, setChatList] = useState([]);
  const [message, setMessage] = useState("");

  const chatEndRef = useRef(null);

  // ================= AUTO SCROLL =================
  const scrollToBottom = () => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ================= FETCH CHAT =================
  const fetchChats = async () => {
    if (!ticketId || !adminId || !patientId) return;

    setLoading(true);
    try {
      const res = await axiosConfig.get(
        `/patient-conversation/get-by-admin-patient/${adminId}/${patientId}`,
      );
      console.log("💬 CHAT RESPONSE:", res.data);
      setChatList(res.data?.data || []);
    } catch (err) {
      console.error("❌ Fetch chat error", err);
    } finally {
      setLoading(false);
      setTimeout(scrollToBottom, 100);
    }
  };

  useEffect(() => {
    fetchChats();
  }, [ticketId]);

  // ================= SEND MESSAGE =================
  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const payload = {
        adminId,
        patientId,
        ticketId,
        patientMessage: message,
        adminMessage: "",
      };

      console.log("📤 SEND MESSAGE:", payload);

      await axiosConfig.post("/patient-conversation/create", payload);

      setMessage("");
      fetchChats();
    } catch (err) {
      console.error("❌ Send error", err);
      swal("Error", "Message not sent", "error");
    }
  };

  return (
    <Card style={{ height: "500px" }}>
      <CardBody className="d-flex flex-column">
        <h5>Patient Conversation</h5>

        {/* CHAT AREA */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            border: "1px solid #ddd",
            padding: "10px",
            borderRadius: "6px",
          }}
        >
          {loading ? (
            <Spinner />
          ) : (
            chatList.map((chat) => (
              <div key={chat._id}>
                {chat.patientMessage && (
                  <div style={{ textAlign: "left", marginBottom: "8px" }}>
                    <span
                      style={{
                        background: "#f1f1f1",
                        padding: "8px 12px",
                        borderRadius: "10px",
                        display: "inline-block",
                        maxWidth: "70%",
                      }}
                    >
                      {chat.patientMessage}
                    </span>
                  </div>
                )}

                {chat.adminMessage && (
                  <div style={{ textAlign: "right", marginBottom: "8px" }}>
                    <span
                      style={{
                        background: "#4f8df7",
                        color: "#fff",
                        padding: "8px 12px",
                        borderRadius: "10px",
                        display: "inline-block",
                        maxWidth: "70%",
                      }}
                    >
                      {chat.adminMessage}
                    </span>
                  </div>
                )}
              </div>
            ))
          )}
          <div ref={chatEndRef} />
        </div>

        {/* INPUT */}
        <div className="d-flex mt-2">
          <Input
            placeholder="Type message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />
          <Button color="primary" className="ml-2" onClick={sendMessage}>
            Send
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default PatientTIcketMessage;
