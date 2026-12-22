import { Link } from "react-router";
import notfound from '../assets/404.gif';

const NotFoundPage = () => {
    return (
        <div className="hero min-h-screen bg-base-200 px-4" style={{ backgroundImage: "url(https://cdn.dribbble.com/userupload/38641125/file/original-cfbf2ce8a91c09246520f22df5512a79.gif)", backgroundSize: 'cover', backgroundRepeat: "no-repeat" }}>
            <div className="flex justify-center items-center">
                <div>
                    <h1 className="text-7xl font-extrabold text-shadow-lg text-shadow-red-500 text-blue-600 hover:translate-x-5 transition-all duration-500 hover:-translate-y-5 hover:rotate-6 ">Not Found!</h1>
                    <div className="grid place-items-center hover:translate-x-24"><Link to="/" className="items-center"><button className="btn btn-primary btn-wide">Go Home</button></Link></div>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;