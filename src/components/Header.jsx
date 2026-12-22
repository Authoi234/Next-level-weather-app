import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div className="navbar fixed top-4 left-1/2 -translate-x-1/2 z-10 bg-base-100/40 backdrop-blur-xs shadow-md shadow-cyan-300 max-w-5xl rounded-full">
            <div className="flex-1">
                <a className="text-3xl font bold ps-4"><span className="text-blue-600 font-extrabold">Authoi</span> Shows</a>
            </div>
            <div className="flex-none">
                <Link to={'/movies'}><button className="btn btn-dash btn-primary mx-3">Movie Listing Page</button></Link>
            </div>
        </div>
    );
}

export default Navbar