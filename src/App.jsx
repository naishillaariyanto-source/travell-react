import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import DestinasiList from "./pages/DestinasiList";
import DetailDestinasi from "./pages/DetailDestinasi";
import BerhasilBooking from "./pages/BerhasilBooking";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinasi" element={<DestinasiList />} />
        <Route path="/destinasi/:slug" element={<DetailDestinasi />} />
        <Route path="/booking" element={<Booking />} />

        {/* 🔥 INI YANG KAMU BUTUH */}
        <Route path="/berhasil-booking" element={<BerhasilBooking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
