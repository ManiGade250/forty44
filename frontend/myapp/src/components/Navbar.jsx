import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className="navbar">
            <Link to="/">Dashboard</Link>
            <Link to="/add">Add User</Link>
        </div>
    );
};

export default Navbar;
