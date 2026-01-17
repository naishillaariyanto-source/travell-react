export default function Promo() {
  const promos = [
    {
      title: "Promo Jepang",
      desc: "Diskon hingga 30% paket tour Jepang"
    },
    {
      title: "Promo Korea",
      desc: "Cashback 1 juta untuk Korea Trip"
    },
    {
      title: "Promo Bali",
      desc: "Liburan Bali hemat mulai 3 jutaan"
    },
    {
      title: "Promo Eropa",
      desc: "Potongan 5 juta paket Eropa"
    }
  ];

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center" }}>Promo Spesial 🎉</h2>

      <div style={styles.scroll}>
        {promos.map((promo, index) => (
          <div key={index} style={styles.card}>
            <h3>{promo.title}</h3>
            <p>{promo.desc}</p>
            <button style={styles.btn}>Lihat Promo</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginTop: "40px"
  },
  scroll: {
    display: "flex",
    gap: "15px",
    overflowX: "auto",
    paddingBottom: "10px"
  },
  card: {
    minWidth: "220px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    backgroundColor: "#fff",
    flexShrink: 0
  },
  btn: {
    marginTop: "10px",
    padding: "8px",
    width: "100%",
    backgroundColor: "#436af9",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }

}
