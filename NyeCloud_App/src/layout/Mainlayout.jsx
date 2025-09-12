import React from "react";
import { Outlet } from "react-router-dom";

const Mainlayout = () => {
  return (
    <>
      {" "}
      <div>
        <h1 className="bg-red-600">Mainlayout</h1>
      </div>
      <Outlet />
    </>
  );
};

export default Mainlayout;
