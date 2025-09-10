import { LOGO_URL } from "../utils/constants";
import { useState } from "react";
import { Link } from "react-router-dom";
import SearchModal from "./SearchModal";
import useIsOnline from "../utils/useIsOnline";

const Header = () => {
  const [bttnName, setbttnname] = useState("Login");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const userStatus = useIsOnline();

  return (
    <nav className=" p-3 mb-3 flex justify-around sticky top-0 z-50 bg-white shadow-md items-center h-20">
      <div
        className=" flex text-3xl font-Poppins font-medium text-orange-500 items-center"
        id="logo"
      >
        <i className="fa-solid fa-utensils"></i>
        <span>YumWheels</span>
      </div>
      <ul className="flex gap-x-18" id="nav-items">
        <li>Online Status: {userStatus ? "✅" : "🔴"}</li>
        <SearchModal isOpen={isSearchOpen} onClose={closeSearch} />
        <li className="font-Poppins font-medium text-base hover:text-orange-500">
          <Link>
            <i className="fa-solid fa-right-to-bracket"></i>
            <span>Sign In</span>
          </Link>
        </li>
        <li className="font-Poppins font-medium text-base hover:text-orange-500">
          <a href="#">
            <i className="fa-solid fa-cart-shopping"></i>
            <span>cart</span>
          </a>
        </li>
        <li className="font-Poppins font-medium text-base hover:text-orange-500">
          <Link to="/about">
            <span>About</span>
          </Link>
        </li>
        <li className="font-Poppins font-medium text-base hover:text-orange-500">
          <Link>
            <i className="fa-solid fa-handshake-angle"></i>
            <span>Contact</span>
          </Link>
        </li>
        <button
          className="login-button"
          onClick={() => {
            bttnName === "Login" ? setbttnname("Logout") : setbttnname("Login");
          }}
        >
          {" "}
          {bttnName}
        </button>
      </ul>
    </nav>
  );
};

export default Header;
