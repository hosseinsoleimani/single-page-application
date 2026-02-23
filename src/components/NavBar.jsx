import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <div>
      <ul>
        <li>
          <NavLink to="/">HOME PAGE</NavLink>
        </li>
        <li>
          <NavLink to="/courses">COURSES</NavLink>
        </li>
        <li>
          <NavLink to="/about-us">ABOUT US</NavLink>
        </li>
      </ul>
    </div>
  );
}

export default NavBar;
