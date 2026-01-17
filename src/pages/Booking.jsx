import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";

export default function Booking() {
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [asal, setAsal] = useState("");
  const [tujuan, setTujuan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [penumpang, setPenumpang] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nama || !asal || !tujuan || !tanggal) {
      alert("Semua field wajib diisi!");
      return;
    }

    navigate("/berhasil-booking", {
      state: {
        nama,
        asal,
        tujuan,
        tanggal,
        penumpang
      }
    });
  };

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h1>Booking Tiket Pesawat ✈️</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Nama Pemesan"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />

          <input
            type="text"
            placeholder="Kota Asal"
            value={asal}
            onChange={(e) => setAsal(e.target.value)}
          />

          <input
            type="text"
            placeholder="Kota Tujuan"
            value={tujuan}
            onChange={(e) => setTujuan(e.target.value)}
          />

          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
          />

          <select
            value={penumpang}
            onChange={(e) => setPenumpang(e.target.value)}
          >
            <option value="1">1 Penumpang</option>
            <option value="2">2 Penumpang</option>
            <option value="3">3 Penumpang</option>
            <option value="4">4 Penumpang</option>
          </select>

          <button type="submit">Cari Tiket</button>
        </form>
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "30px",
    maxWidth: "420px",
    margin: "40px auto",
    textAlign: "center",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  }
};
