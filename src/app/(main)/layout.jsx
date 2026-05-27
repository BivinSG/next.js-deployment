import Footer from "../../../Components/Footer";
import Navbar from "../../../Components/Navbar";

export default function mainLayout({ children }) {
  return (
    <>
      <div style={{ flex: "1", padding: "10px" }}>
        <main style={{ flex: "1", padding: "30px" }}>{children}</main>
      </div>
      <Footer />
    </>
  );
}
