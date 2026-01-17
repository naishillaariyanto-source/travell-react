import { useNavigate } from "react-router-dom";
import "./Filter.css";
export default function Filter() {
  const navigate = useNavigate();

  return (
    <div style={styles.box}>
      <select style={styles.select}>
        <option value="">Pilih Negara</option>
        <option value="jepang">Jepang</option>
        <option value="korea">Korea</option>
        <option value="indonesia">Indonesia</option>
        <option value="singapura">Singapura</option>
      </select>

      <select style={styles.select}>
        <option value="">Pilih Budget</option>
        <option value="5jt"> 5 Juta</option>
        <option value="10jt">5 - 10 Juta</option>
        <option value="20jt"> 10 Juta</option>
      </select>
       {/* BOOKING */}
      <button
        style={styles.bookingBtn}
        onClick={() => navigate("/booking")}
      >
        Booking
      </button>
    </div>
  );
}

const styles = {
  box: {
    display: "flex",
    gap: "10px",
    margin: "20px 0"
  },
  input: {
    padding: "10px",
    fontSize: "14px"
  },
  button: {
    padding: "10px 20px",
    background: "#ff6b00",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};
