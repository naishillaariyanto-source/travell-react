import { useParams } from "react-router-dom";
import Navbar from "../components/navbar";
import "./Destinasi.css";

const dataDestinasi = {
  jepang: {
    nama: "Jepang",
    budget: "8 - 12 Juta",
    deskripsi: "Budaya unik, teknologi maju, dan Gunung Fuji.",
    image: "/images/countries/jepang.jpg"
  },
  korea: {
    nama: "Korea",
    budget: "7 - 10 Juta",
    deskripsi: "K‑Pop, drama, dan kuliner khas.",
    image: "/images/countries/korea-selatan.jpg"
  },
  Turki: {
    nama: "Turki",
    budget: "12 Juta",
    deskripsi: "Pantai dan budaya yang indah.",
    image: "/images/countries/Turkey.jpg"
  },
  Singapore: {
    nama: "Singapore",
    budget: "3 - 6 Juta",
    deskripsi: "Pantai dan budaya yang indah.",
    image: "/images/countries/singapore.jpg"
  }
};

export default function DestinasiDetail() {
  const { slug } = useParams();
  const destinasi = dataDestinasi[slug];

  if (!destinasi) {
    return <h2 style={{ textAlign: "center" }}>Destinasi tidak ditemukan</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="destinasi-detail">
        <h1>{destinasi.nama}</h1>

        <img
          src={destinasi.image}
          alt={destinasi.nama}
          className="destinasi-detail-img"
        />

        <p><b>Budget:</b> {destinasi.budget}</p>
        <p>{destinasi.deskripsi}</p>
      </div>
    </>
  );
}
