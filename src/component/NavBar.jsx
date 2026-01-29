import Logo from "./Logo";
import MoviesFound from "./MoviesFound";
import SearchBar from "./SearchBar";

const NavBar = ({ children }) => {
  return (
    <nav className="nav-bar">
      <Logo />
      {children}
    </nav>
  );
};

export default NavBar;
