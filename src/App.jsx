import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [openInvite, setOpenInvite] = useState(false);
  //   const params = new URLSearchParams(window.location.search);
  // const guestName = params.get("guest") || "Dear Guest";

  return (
    <>
      {!openInvite ? (
        <div className="envelope-container">
          <div className="envelope">
            <h2>Wedding Invitation</h2>

            <button onClick={() => setOpenInvite(true)} className="open-btn">
              Open Invitation
            </button>
          </div>
        </div>
      ) : (
        <WeddingPage />
      )}
    </>
  );
}

function WeddingPage() {
  const params = new URLSearchParams(window.location.search);
  const guestName = params.get("guest") || "Dear Guest";

  return (
    <div className="wedding-page">
      <audio autoPlay loop>
        <source src="/music.mp3" type="audio/mp3" />
      </audio>

      <section className="hero">
        <h4 className="guest-name">Welcome, {guestName} ❤️</h4>
        <h3>Together With Their Families</h3>

        <div className="monogram">R ♥ P</div>
        <h1>Rahul ❤️ Priya</h1>

        

        <div className="hearts">
          <span>❤️</span>
          <span>❤️</span>
          <span>❤️</span>
          <span>❤️</span>
          <span>❤️</span>
        </div>

        <div className="petals">
          {[...Array(15)].map((_, i) => (
            <span key={i}>🌹</span>
          ))}
        </div>

        <div className="sparkles"></div>

        <div className="countdown">
          <p className="mt-5 pt-5">Invite You To Celebrate Their Wedding</p>
          <Countdown />
        </div>
      </section>

      <section className="couple-section">
        <div className="person">
          <img
            src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
            alt="maleperson"
          />
          <h2>Rahul</h2>
        </div>

        <div className="person">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
            alt="femaleperson"
          />
          <h2>Priya</h2>
        </div>
      </section>

      <section className="event-section">
        <h2>Wedding Details</h2>

        <p>📅 25 December 2026</p>
        <p>🕒 7:00 PM</p>
        <p>📍 Grand Palace, Mumbai</p>

        {/* <a href="https://maps.google.com" target="_blank">
          View Location
        </a> */}

        <a
          href="https://maps.google.com/?q=Grand+Palace+Mumbai"
          target="_blank"
          className="map-btn"
        >
          📍 Open Google Maps
        </a>
      </section>
      <section className="story-section">
        <h2>Our Love Story ❤️</h2>

        <p>
          Every love story is beautiful, but ours is our favorite. From our
          first meeting to this magical moment, every memory has brought us
          closer together. We are excited to begin this new chapter and
          celebrate it with you.
        </p>
      </section>

      {/* <section className="gallery">
        <h2>Memories</h2>

        <div className="gallery-grid">
          <img src="/img1.jpg" />
          <img src="/img2.jpg" />
          <img src="/img3.jpg" />
          <img src="/img4.jpg" />
        </div>
      </section> */}

      <section className="gallery-section">
        <h2>Beautiful Memories 📸</h2>

        <div className="gallery-grid">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552"
            alt=""
          />

          <img
            src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486"
            alt=""
          />

          <img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc"
            alt=""
          />

          <img
            src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8"
            alt=""
          />
        </div>
      </section>
      <section className="schedule-section">
        <h2>Wedding Events ✨</h2>

        <div className="event-card">
          <h3>💛 Haldi Ceremony</h3>
          <p>24 December 2026</p>
          <p>10:00 AM</p>
        </div>

        <div className="event-card">
          <h3>🎶 Sangeet Night</h3>
          <p>24 December 2026</p>
          <p>7:00 PM</p>
        </div>

        <div className="event-card">
          <h3>💍 Wedding Ceremony</h3>
          <p>25 December 2026</p>
          <p>7:00 PM</p>
        </div>
      </section>

      <section className="rsvp">
        <a href="https://wa.me/9423664116" target="_blank" className="rsvp-btn">
          RSVP on WhatsApp
        </a>
      </section>
      {/* <footer>Made with ❤️ for our beloved guests</footer> */}
      <footer className="footer">
        <h2>Rahul ❤️ Priya</h2>

        <p>25 December 2026</p>

        <p>Forever Begins Here</p>
      </footer>
    </div>
  );
}

// function Countdown() {
//   return (
//     <div className="timer">
//       <div>
//         <h2>120</h2>
//         <span>Days</span>
//       </div>

//       <div>
//         <h2>10</h2>
//         <span>Hours</span>
//       </div>

//       <div>
//         <h2>35</h2>
//         <span>Minutes</span>
//       </div>
//     </div>
//   );
// }

function Countdown() {
  const weddingDate = new Date("Jun 21, 2026 19:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="timer">
      <div>
        <h2>{timeLeft.days}</h2>
        <span>Days</span>
      </div>

      <div>
        <h2>{timeLeft.hours}</h2>
        <span>Hours</span>
      </div>

      <div>
        <h2>{timeLeft.minutes}</h2>
        <span>Minutes</span>
      </div>

      <div>
        <h2>{timeLeft.seconds}</h2>
        <span>Seconds</span>
      </div>
    </div>
  );
}
export default App;
