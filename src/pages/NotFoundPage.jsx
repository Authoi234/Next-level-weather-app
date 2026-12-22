import { Link } from "react-router";

const NotFoundPage = () => {
    return (
        <div className="hero min-h-screen bg-base-200 px-4">
            <div className="hero-content text-center">
                <div className="max-w-md">
                    <div className="badge badge-primary badge-outline mb-4 font-semibold">
                        404 Error
                    </div>

                    <h1 className="text-7xl font-extrabold tracking-tight text-primary">
                        404
                    </h1>

                    <h2 className="mt-4 text-2xl font-bold text-base-content">
                        Page not found
                    </h2>

                    <p className="py-4 text-base-content/70">
                        Sorry, we couldn’t find the page you’re looking for. It might have
                        been moved or deleted.
                    </p>

                    <div className="mt-2 flex flex-wrap justify-center gap-3">
                        <Link href="/" className="btn btn-primary">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;