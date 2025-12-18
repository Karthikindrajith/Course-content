import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppFloat = () => {
  const phone = "917395814082";
  const message = encodeURIComponent(
    "Hello 👋 I want details about your services."
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "25px",
        right: "25px",
        background: "#25D366",
        color: "#fff",
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "32px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        zIndex: 999,
      }}
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsAppFloat;
