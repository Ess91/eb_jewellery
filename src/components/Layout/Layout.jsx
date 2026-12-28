import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../Header/Header";
import MobileMenu from "../MobileMenu/MobileMenu";
import Footer from "../Footer/Footer";
import "../../styles/index.scss";
import "./Layout.scss";

const TITLES = {
  "/": "EB Jewellery",
  "/catalogue": "Catalogue | EB Jewellery",
  "/wholesale": "Wholesale | EB Jewellery",
  "/about": "About | EB Jewellery",
  "/clients": "Clients | EB Jewellery",
  "/book": "Book an appointment | EB Jewellery",
};

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // every new page starts at the top, with its own browser tab title
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = TITLES[pathname] ?? "EB Jewellery";
  }, [pathname]);

  return (
    <div className="ebJewelleryContainer">
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((v) => !v)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className={pathname === "/" ? undefined : "innerPage"}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
