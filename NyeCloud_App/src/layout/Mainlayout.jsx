import React from "react";
import { Outlet } from "react-router-dom";
import Nav from "../components/nav";

const Mainlayout = () => {
  return (
    <>
      <div className="max-w-[1000px] mx-auto ">
        <div>
          <Nav />
        </div>
        <Outlet />
      </div>
    </>
  );
};

export default Mainlayout;
