import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import CardLoading from "../components/CardLoading";

const Shows = () => {
    const [search, setSearch] = useState("");
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1)
    const totalPages = data.length / 16
    const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
    const startIndex = (currentPage - 1) * 16;
    const endIndex = startIndex + 16;

    useEffect(() => {
        fetch(`https://api.tvmaze.com/shows`)
            .then(res => res.json())
            .then(data => {
                setData(data)
                setLoading(false);
            })
            .catch(error => {
                console.log(error);
                setLoading(false);
            });
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCurrentPage(1);

        const value = search.trim();

        setLoading(true);
        try {
            const res = await fetch(`https://api.tvmaze.com/search/shows?q=${value}`);
            if (!res.ok) throw new Error("Failed to fetch shows");
            const data = await res.json();
            setLoading(false);
            setData(data);
            console.log(data)
        } catch (error) {
            console.error("Error fetching shows:", error);
            setLoading(false);
        }
    };

    return (
        <div className="mt-23.5">
            <form onSubmit={handleSubmit} className="pb-10 max-w-5xl">
                <legend className="text-3xl font-semibold py-5">Which show come to your mind?</legend>
                <div className="aura flex join">
                    <div className="join-item w-full"><input type="text" onChange={(e) => setSearch(e.target.value)} className="input input-xl w-full" placeholder="Type here" /></div>
                    <button className="btn btn-xl btn-neutral join-item" type="submit"><SearchIcon /></button>
                </div>
            </form>
            {
                !loading ?
                    <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
                        {data.slice(startIndex, endIndex)?.map((item) => <MovieCard item={item}></MovieCard>)}
                    </div>
                    :
                    <CardLoading></CardLoading>
            }
            <div>
                <div className="join">
                    {pages.map((page) => (
                        <input
                            key={page}
                            className="join-item btn btn-square"
                            type="radio"
                            name="options"
                            aria-label={String(page)}
                            checked={currentPage === page}
                            onChange={() => setCurrentPage(page)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Shows;