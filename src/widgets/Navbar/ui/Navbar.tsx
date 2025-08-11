import React from "react";
import { NavItem } from "./NavItem";

export const Navbar = () => {
  const items = ["Главная", "О проекте"];

  return (
    <nav>
      {items.map((text, i) => (
        <NavItem key={i} text={text} />
      ))}
    </nav>
  );
};
