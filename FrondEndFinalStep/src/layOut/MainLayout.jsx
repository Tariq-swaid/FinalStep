import React, { useEffect, useState } from "react";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import Header from "../components/Layouts/Header";
import ChatButton from "../components/UI/Buttons/ChatButton";
import Footer from "../components/Layouts/Footer";
import { useSelector } from "react-redux";

export const MainLayout = () => {
  const { isAdmin } = useSelector((state) => state.auth);

  // If Admin is here, force them to go to /admin
  if (isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const Location = useLocation();
  console.log(Location);
  const [hasContainer, setHasContainer] = useState(
    Location.pathname != "/Projects"
  );
  useEffect(() => {
    window.scrollTo(0, 0);
    setHasContainer(Location.pathname != "/Projects");
  }, [Location]);

  return (
    <>
      <Header />
      <div className={hasContainer ? "container" : ""}>
        <Outlet />
      </div>
      <ChatButton />
      <Footer />
    </>
  );
};

export default MainLayout;
