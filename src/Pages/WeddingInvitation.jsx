import React from "react";
import "../Css/WeddingInvitation.css";

function WeddingInvitation() {
  return (
    <div className="invitation-container">
      <div className="overlay">
        <div className="card">
          <h3>You're Invited</h3>

          <h1 className="couple-name">
            Rahul ❤️ Priya
          </h1>

          <p className="date">
            25 December 2026
          </p>

          <p className="venue">
            Grand Palace, Mumbai
          </p>

          <p className="message">
            Together with our families,
            we warmly invite you to celebrate
            our wedding ceremony.
          </p>

          <button className="btn">
            Save The Date
          </button>
        </div>
      </div>

      {/* Floating Hearts */}
      <div className="heart heart1"></div>
      <div className="heart heart2"></div>
      <div className="heart heart3"></div>
      <div className="heart heart4"></div>
    </div>
  );
}

export default WeddingInvitation;