import { NavLink } from "react-router";
import { FiBookOpen } from "react-icons/fi";
import { LuLeaf } from "react-icons/lu";
import { LuCopyright } from "react-icons/lu";
import { CiHome } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { LuLibrary } from "react-icons/lu";
import { LuNotebookPen } from "react-icons/lu";
import { LuChartNoAxesCombined } from "react-icons/lu";
import { LuSparkles } from "react-icons/lu";


// Todo
// toggle sidebar-open class when closing/opening the sidebar
// calculate the top value
// from 1200px screen width, always display the sidebar

export default function Sidebar() {
    return (
        <div className="sidebar bg-sidebar-bg">
            <header>
                <a>
                    <div>
                        <span>
                            <FiBookOpen />
                        </span>
                        <div>
                            <span>
                                Leafnote
                            </span>
                            <span>
                                READ & GROW
                            </span>
                        </div>
                    </div>
                </a>
                <div>
                    <p>Your quiet reading space</p>
                </div>
            </header>
            <div>
                <div>
                    <p>DISCOVER</p>
                    <nav>
                        <NavLink to="/">
                            <div>
                                <CiHome />
                            </div>
                            <p>
                                Home
                            </p>
                        </NavLink>
                        <NavLink to="/search">
                            <div>
                                <CiSearch />
                            </div>
                            <p>
                                Book search
                            </p>
                        </NavLink>
                    </nav>
                </div>
                <div>
                    <p>MY READING</p>
                    <nav>
                        <NavLink to="/my-library">
                            <div>
                                <LuLibrary />
                            </div>
                            <p>
                                My Library
                            </p>
                        </NavLink>
                        <NavLink to="/reading-journal">
                            <div>
                                <LuNotebookPen />
                            </div>
                            <p>
                                Reading Journal
                            </p>
                        </NavLink>
                        <NavLink to="/reading-stats">
                            <div>
                                <LuChartNoAxesCombined />
                            </div>
                            <p>
                                Reading stats
                            </p>
                        </NavLink>
                        <NavLink to="/for-you">
                            <div>
                                <LuSparkles />
                            </div>
                            <p>
                                For you
                            </p>
                        </NavLink>
                    </nav>
                </div>
            </div>
            <footer>
                <div>
                    <span><LuLeaf /></span>
                    <p>
                        One book.
                        A Whole new world.
                    </p>
                    <p>Discover your next story.</p>
                </div>
                <div>
                    LEAFNOTE <LuCopyright /> 2026
                </div>
            </footer>
        </div>
    )
}