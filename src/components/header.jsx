function Header() {
  return (
    <header style={styles.header}>
      <h2>Travel App</h2>

      <nav>
        <a style={styles.link} href="#">Home</a>
        <a style={styles.link} href="#">Destinasi</a>
        <a style={styles.link} href="#">Kontak</a>
      </nav>
    </header>
  );
}

const styles = {
  header:{
    display:"flex",
    justifyContent:"space-between",
    padding:"15px 25px",
    background:"#1e90ff",
    color:"white"
  },
  link:{
    margin:"0 10px",
    color:"white",
    textDecoration:"none"
  }
}

export default Header;
