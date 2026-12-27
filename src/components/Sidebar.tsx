import { Link } from "react-router";
import { FiBookOpen } from "react-icons/fi";
import { LuLeaf } from "react-icons/lu";
import { LuCopyright } from "react-icons/lu";
import { CiHome } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { LuLibrary } from "react-icons/lu";
import { LuNotebookPen } from "react-icons/lu";
import { LuChartNoAxesCombined } from "react-icons/lu";
import { LuSparkles } from "react-icons/lu";

export default function Sidebar() {
    return (
        <div className="bg-sidebar-bg">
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
                        <Link to="/">
                            <div>
                                <CiHome />
                            </div>
                            <p>
                                Home
                            </p>
                        </Link>
                        <Link to="/search">
                            <div>
                                <CiSearch />
                            </div>
                            <p>
                                Book search
                            </p>
                        </Link>
                    </nav>
                </div>
                <div>
                    <p>MY READING</p>
                    <nav>
                        <Link to="/search">
                            <div>
                                <LuLibrary />
                            </div>
                            <p>
                                My Library
                            </p>
                        </Link>
                        <Link to="/search">
                            <div>
                                <LuNotebookPen />
                            </div>
                            <p>
                                Reading Journal
                            </p>
                        </Link>
                        <Link to="/search">
                            <div>
                                <LuChartNoAxesCombined />
                            </div>
                            <p>
                                Reading stats
                            </p>
                        </Link>
                        <Link to="/search">
                            <div>
                                <LuSparkles />
                            </div>
                            <p>
                                For you
                            </p>
                        </Link>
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