
import { Link } from "react-router-dom";

const NavBar = () => {
    return (
 <div className="flex justify-end items-center gap-15 bg-gray-800 text-white  text-lg p-5">
            <Link to="/" className="hover:text-blue-400">Home</Link>

            <Link to="/students" className="hover:text-blue-400">Students</Link>

            <Link to="/about" className="hover:text-blue-400">About</Link>

            <Link to="/contact" className="hover:text-blue-400">Contact</Link>

        </div>
    );
};

export default NavBar;
