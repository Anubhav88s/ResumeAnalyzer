import { Link } from "react-router";

/**
 * Navbar component.
 * Displays the application logo and navigation links.
 *
 * @returns {JSX.Element} The rendered Navbar.
 */
const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/">
                <p className="text-2xl font-bold text-gradient">RESUMIND</p>
            </Link>
            <Link to="/upload" className="primary-button w-fit">
                Upload Resume
            </Link>
        </nav>
    )
}
export default Navbar
