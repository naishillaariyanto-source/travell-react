import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import "./Destinasi.css";

const destinasiPopuler = [
  {
    slug: "jepang",
    nama: "Jepang",
    harga: "8 - 12 Juta",
    image: "/images/countries/jepang.jpg"
  },
  {
    slug: "korea",
    nama: "Korea",
    harga: "7 - 10 Juta",
    image: "/images/countries/korea-selatan.jpg"
  },
  {
    slug: "turkey",
    nama: "Turkey",
    harga: "12 Juta",
    image: "/images/countries/Turkey.jpg"
  },
  {
    slug: "singapore",
    nama: "Singapore",
    harga: "4 - 7 Juta",
    image: "/images/countries/singapore.jpg"
  }
];

export default function DestinasiList() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="destinasi-page">
        <h1>Destinasi Populer 🌍</h1>

        {/* SLIDER */}
        <div className="destinasi-slider">
          {destinasiPopuler.map((item, index) => (
            <div className="destinasi-card" key={index}>
              <img src={item.image} alt={item.nama} />

              <div className="destinasi-info">
                <h3>{item.nama}</h3>
                <p>{item.harga}</p>

                <button
                  onClick={() => navigate(`/destinasi/${item.slug}`)}
                >
                  Lihat Destinasi
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FILTER */}
        <div className="destinasi-filter">
          <button>Negara</button>
          <button>Budget</button>
          <button>Book Tiket</button>
        </div>

        {/* PROMO */}
        <div className="destinasi-promo">
          <h2>Promo Spesial 🎉</h2>
          <p>Dapatkan diskon menarik untuk perjalanan impianmu!</p>
        </div>

        {/* FOOTER */}
        <footer className="footer">
          <div>
            <h4>About Us</h4>
            <p>en'three travel membantu kamu menjelajahi dunia.</p>
          </div>

          <div>
            <h4>Contact</h4>
            <p>Email:en'three travel@mail.com</p>
            <p>Phone: 0812-3456-7890</p>
          </div>

          <div>
            <h4>Media Sosial</h4>
            <p>Instagram</p>
            <p>Facebook</p>
            <p>Twitter</p>
          </div>
        </footer>
      </div>
    </>
  );
}
