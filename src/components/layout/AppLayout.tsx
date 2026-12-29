import { Outlet } from "react-router";
import Sidebar from "./Sidebar";

export default function AppLayout() {
    return (
        <div className="leafnote-body">
            <div className="mobile-header">

            </div>
            <div className="sidebar">
                <Sidebar />
            </div>
            <div className="leafnote-main">
                <Outlet />
            </div>
        </div>
    )
}