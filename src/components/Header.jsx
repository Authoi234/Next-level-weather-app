import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div className="navbar fixed top-4 left-1/2 -translate-x-1/2 bg-base-100/40 backdrop-blur-xs shadow-md shadow-cyan-300 max-w-5xl rounded-full">
            <div className="flex-1">
                <a className="text-3xl font bold ps-4"><span className="text-blue-600 font-extrabold">Authoi</span> Shows</a>
            </div>
            <div className="flex-none">
                <Link to={'/movies'}><button className="btn btn-dash btn-primary mx-3">Movie Listing Page</button></Link>
                <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img
                                alt="Tailwind CSS Navbar component"
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                        </div>
                    </div>
                    <ul
                        tabIndex={-1}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li>
                            <a className="justify-between">
                                Profile
                                <span className="badge">New</span>
                            </a>
                        </li>
                        <li><a>Settings</a></li>
                        <li><a>Logout</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Navbar