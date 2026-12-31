import { FiBookOpen } from "react-icons/fi";
import { Link } from "react-router";
import { LuMenu } from "react-icons/lu";
import Button from "../ui/Button";

export default function MobileHeader() {
    return (
        <div className="mobile-header bg-sidebar-bg border-b border-theme-border">
            <div className="mobile-header-logo-wrapper">
                <Link to='/'>
                    <FiBookOpen />
                </Link>
                <span>Leafnote</span>
            </div>
            <Button><LuMenu /></Button>
        </div>
    )
}