import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import destinasiData from "../data/DestinasiData";
import "./DetailDestinasi.css"; // ✅ WAJIB

export default function DetailDestinasi() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const destinasi = destinasiData.find(
    (item) => item.slug === slug
  );

  if (!destinasi) {
    return <h2 style={{ textAlign: "center" }}>Destinasi tidak ditemukan</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="detail-container">
        <img
          src={destinasi.image}
          alt={destinasi.nama}
          className="detail-image"   // ✅ PENTING
        />

        <div className="detail-content">
          <h1>{destinasi.nama}</h1>
          <p className="detail-harga">Budget: {destinasi.harga}</p>
          <p>{destinasi.deskripsi}</p>

          <button
            className="booking-btn"
            onClick={() => navigate("/booking")}
          >
            Book Sekarang
          </button>
        </div>
      </div>
    </>
  );
}
