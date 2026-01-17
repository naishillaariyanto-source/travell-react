import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Promo from "../components/Promo";
import "./Home.css";

const sliderData = [
  { slug: "jepang", image: "/images/countries/jepang.jpg", nama: "Jepang" },
  { slug: "korea", image: "/images/countries/korea-selatan.jpg", nama: "Korea" },
  { slug: "singapore", image: "/images/countries/singapore.jpg", nama: "Singapore" },
  { slug: "italia", image: "/images/countries/italia.jpg", nama: "Italia" },
  { slug: "belanda", image: "/images/countries/belanda.jpg", nama: "Belanda" },
  { slug: "france", image: "/images/countries/france.jpg", nama: "France" },
];

export default function Home() {
  const sliderRef = useRef(null);
  const navigate = useNavigate();

  /* AUTO SLIDE */
  useEffect(() => {
    const interval = setInterval(() => {
      if (!sliderRef.current) return;

      sliderRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });

      if (
        sliderRef.current.scrollLeft +
          sliderRef.current.offsetWidth >=
        sliderRef.current.scrollWidth
      ) {
        sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Temukan petualanganmu bersama kami</h1>
          <p>
            Jelajahi destinasi impian dengan pengalaman terbaik dan harga
            terjangkau.
          </p>
        </div>
      </section>

      {/* SLIDER DESTINASI */}
      <section className="home-slider-section">
        <h2>Destinasi Favorit ✈️</h2>

        <div className="home-slider-wrapper">
          <button className="arrow left" onClick={scrollLeft}>‹</button>

          <div className="home-slider" ref={sliderRef}>
            {sliderData.map((item, index) => (
              <div
                key={index}
                className="slider-card"
                onClick={() => navigate(`/destinasi/${item.slug}`)}
              >
                <img src={item.image} alt={item.nama} />
                <div className="slider-text">{item.nama}</div>
              </div>
            ))}
          </div>

          <button className="arrow right" onClick={scrollRight}>›</button>
        </div>
      </section>

      <Promo />

      {/* TESTIMONI */}
      <section className="testimoni">
        <h2>Apa Kata Mereka?</h2>

        <div className="testimoni-grid">
          <div className="testi-card">
            <p>"Pelayanannya keren banget, liburan jadi nyaman!"</p>
            <h4>- Andi</h4>
          </div>

          <div className="testi-card">
            <p>"Harga terjangkau tapi fasilitas lengkap."</p>
            <h4>- Sinta</h4>
          </div>
        </div>
      </section>
    </>
  );
}
