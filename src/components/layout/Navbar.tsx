import { Link } from "react-router";
import { ModeToggle } from "../mode-toggler";

const Navbar = () => {
  return (
    <nav className="max-w-7xl mx-auto h-16 flex items-center justify-between gap-3 px-3">
      <div className="flex items-center">
        <h2>hello</h2>
      </div>
     
        <Link to="/">Task</Link>
        <Link to="/user">Users</Link>
      
      <div className="ml-auto">
        <ModeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
