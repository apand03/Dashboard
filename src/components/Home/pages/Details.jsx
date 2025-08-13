import React from "react";
import { Outlet } from "react-router";

const Details = () => {
  return (
    <section className="details-page">
      <Outlet />
    </section>
  );
};

export default Details;
