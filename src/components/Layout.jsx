import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AnnouncementBar from "./AnnouncementBar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Toast from "../features/toast/Toast";

const Layout = () => {
  const { pathname } = useLocation();

  // Page badalne par upar se shuru ho (warna purani scroll position rehti hai)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Toast />
    </>
  );
};

export default Layout;