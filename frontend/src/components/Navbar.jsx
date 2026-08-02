import { Link } from "react-router-dom";
import "./Navbar.css";


function Navbar() {

    return (

        <nav className="navbar">

            <div className="logo">
                Insurance Management System
            </div>


            <div className="nav-links">


                <Link to="/clients">
                    Clients
                </Link>


                <Link to="/add-client">
                    Add Client
                </Link>


                <Link to="/policies">
                    Policies
                </Link>


                <Link to="/claims">
                    Claims
                </Link>


                <Link to="/payments">
                    Payments
                </Link>


                <Link to="/agents">
                    Agents
                </Link>


            </div>


        </nav>

    );

}


export default Navbar;