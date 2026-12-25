import { Link } from "react-router";

export default function Sidebar() {
    return (
        <div className="bg-sidebar-bg">
            <p>Sidebar</p>
            <nav>
                <Link to="/">Home</Link> | <Link to="/about">About</Link>
            </nav>
        </div>
    )
}