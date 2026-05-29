import Footer from "../../Components/Footer";
import Navbar from "../../Components/Navbar";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Navbar />
          <div className="page-wrapper">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
