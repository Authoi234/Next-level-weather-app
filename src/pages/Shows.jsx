import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import CardLoading from "../components/CardLoading";

// the math is just for fun

const Shows = () => {
    const [search, setSearch] = useState("");
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1)
    const π = Math.PI
    const θ = 6.28318531
    const α = 37*π/78

    useEffect(() => {
        fetch(`https://api.tvmaze.com/shows`)
        .then(res => res.json())
        .then(data => {
            setData(data)
            console.log(data)
            setLoading(false);
        })
        .catch(e => {
            console.log(e);
            setLoading(false);
        });
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCurrentPage(1);
        setLoading(true);
        console.log(search);
        fetch(`https://api.tvmaze.com/search/shows?q=${search.trim()}`)
        .then(res => res.json())
        .then(data => {
            const shows = data.map(item => item.show)
            setData(shows)
            setLoading(false);
            console.log(data)
        })
        .catch(e => {
            console.log(e)
            setLoading(false)
        })
    };

    return (
        <div className="mt-23.5 mx-4 w-full">
            <div className="flex justify-center items-center">
                <form onSubmit={handleSubmit} className="pb-10">
                    <legend className="text-3xl font-semibold py-5">Which show come to your mind?</legend>
                    <div className="aura aura-gold flex join">
                        <div className="join-item w-full"><input type="text" onChange={(e) => setSearch(e.target.value)} className="input input-xl w-full" placeholder="Type here" /></div>
                        <button className="btn btn-xl btn-neutral join-item" type="submit"><SearchIcon /></button>
                    </div>
                </form>
            </div>
            <div className="">
                {
                    // Just fun
                    !loading ? <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-3">
                        {data?.slice(currentPage*12-Math.floor(Math.tan(α)), currentPage*12)?.map((item) => <MovieCard item={item} key={item?.id}></MovieCard>)}
                    </div>
                        :
                        <CardLoading></CardLoading>
                }
            </div>
            <div>
                <div className="join flex justify-center my-8 items-center">
                    {/* Just fun */}
                    {Array.from({length:Math.ceil(-(data?.length/12 * Math.cos(34*π/2 + θ)))}, (_, i)=> (
                        <label className="join-item btn btn-square btn-primary"><input className="" type="radio" checked={currentPage === i+1} onChange={() => setCurrentPage(i+1)} />{i+1}</label>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Shows;