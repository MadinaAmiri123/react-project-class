import { useState } from "react";
import { logo } from "../assets";
import { navLinks } from "../Constants";

function Navbar() {
  const [active, setActive] = useState("home");

  return (
    <nav className="w-full py-6 flex justify-between items-center">
      <img src={logo} alt="logo" className=" mx-10 w-[124px] h-[32px]" />

      {/* desktop menu */}
      <ul className="list-none sm:flex hidden mx-10 justify-end items-center flex-1">
        {navLinks.map((nav, index) => (
          <li
            key={nav.id}
            className={`${index === navLinks.length - 1 ? "mr-0" : "mr-10"} ${
              active === nav.title ? "text-white" : "text-dimWhite"
            }`}
            onClick={() => setActive(nav.title)}
          >
            <a href={`#${nav.id}`}>{nav.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
