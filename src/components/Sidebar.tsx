import { Link } from "react-router";

export default function Sidebar() {
    return (
        <>
            <p>Sidebar</p>
            <div>
                <Link to="/">Home</Link> | <Link to="/about">About</Link>
            </div>
        </>
    )
}