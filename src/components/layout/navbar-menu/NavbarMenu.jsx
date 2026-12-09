import { Link, useLocation } from "react-router-dom";
import React from "react";
import { nav_bar_data } from "../../../data/data";

const NavbarMenu = () => {
  const location = useLocation();

  const isActive = (paths) =>
    paths.includes("/home") && location.pathname === "/"
      ? true
      : paths.some((path) => location.pathname.startsWith(path));

  return (
    <ul className="flex-start gap-5 hidden! lg:flex!">
      {nav_bar_data.map((data, index) => {
        return (
          <Link
            to={data.url[0]}
            key={index}
            className={isActive(data.url) ? "text-orange! font-bold" : ""}
          >
            {data.title}
          </Link>
        );
      })}
    </ul>
  );
};

export default React.memo(NavbarMenu);
