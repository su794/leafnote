import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import MobileHeader from "./MobileHeader";

export default function AppLayout() {
    return (
        <div className="leafnote-body">
            <MobileHeader />
            <div className="sidebar">
                <Sidebar />
            </div>
            <div className="leafnote-main">
                <Outlet />
            </div>
        </div>
    )
}