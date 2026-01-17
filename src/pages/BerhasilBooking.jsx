import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import "./BerhasilBooking.css";

export default function BerhasilBooking() {
  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state;

  if (!data) {
    return (
      <>
        <Navbar />
        <h2 style={{ textAlign: "center", marginTop: "40px" }}>
          Data booking tidak ditemukan
        </h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="success-wrapper">
        <div className="success-card">
          <div className="success-icon">✈️</div>

          <h1>Booking Tiket Berhasil!</h1>
          <p className="success-subtitle">
            Terima kasih, <strong>{data.nama}</strong> 🎉
            <br />
            Tiket pesawatmu siap!
          </p>

          <div className="success-detail">
            <p>
              <span>🛫 Asal</span>: {data.asal}
            </p>
            <p>
              <span>🛬 Tujuan</span>: {data.tujuan}
            </p>
            <p>
              <span>📅 Tanggal</span>: {data.tanggal}
            </p>
            <p>
              <span>👥 Penumpang</span>: {data.penumpang} orang
            </p>
          </div>

          <div className="success-actions">
            <button onClick={() => navigate("/")}>
              🏠 Kembali ke Home
            </button>
            <button
              className="outline"
              onClick={() => navigate("/booking")}
            >
              ✈️ Booking Lagi
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
