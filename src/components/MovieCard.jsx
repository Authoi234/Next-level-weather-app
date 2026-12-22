import { ArrowUpRight } from "lucide-react";

const MovieCard = ({ item }) => {
    return (
        <div>
            <div className="card card-side bg-base-100 shadow-sm">
                <img className="w-xl h-68.75" src={item?.image?.medium} />
                <div className="card-body">
                    <h2 className="text-3xl font-semibold">{item?.name}</h2>
                    {item?.summary ? item.summary.replace(/<[^>]+>/g, "").slice(0, 255) + "...." : "No summary available."}
                    <p className="text-md"><b>{item?.type} | {item?.language} </b></p>
                    <div className="card-actions justify-between items-center">
                        <div className="flex justify-center items-center">
                            <div className="rating">
                                {Array.from({ length: item?.rating?.average }, (_, i) => (<div className="mask mask-star bg-orange-400" aria-current="true"></div>))}
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={() => document.getElementById(`my_modal_${item?.id}`).showModal()}>Details</button>
                    </div>
                </div>
            </div>

            <dialog id={`my_modal_${item?.id}`} className="modal">
                <div className="modal-box max-w-3xl p-0 my-8 scrollbar-thin scrollbar-thumb-white/30  scrollbar-track-black/30" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.30), rgba(0, 0, 0, 0.70)), url(${item?.image?.original})`, backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>
                    <form method="dialog">
                        <button className="btn btn-md btn-circle btn-outline hover:text-black text-white absolute right-2 top-2">✕</button>
                    </form>
                    <div className="p-6 text-white">
                        <h2 className="text-4xl font-bold mb-2">
                            {item?.name}
                        </h2>
                        <div className="flex flex-wrap gap-3 text-sm mb-4">
                            <div className="rating">{Array.from({ length: item?.rating?.average }, (_, index) => (<div className="mask mask-star bg-orange-400" aria-current="true"></div>))}</div>
                            <span className="badge badge-xl badge-outline">📅 {item?.premiered ?? "Unknown"}</span>
                            <span className="badge badge-outline badge-xl">🎞 {item?.status}</span>
                        </div>
                        <h3 className="font-semibold text-xl mb-2">Overview</h3>
                        <p className="text-gray-300">{item?.summary ? item.summary.replace(/<[^>]+>/g, "") : "No summary available."}</p>
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="font-semibold text-xl mb-2">Genres</h3>
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {item?.genres?.map((genre) => (<span key={genre} className="badge badge-xl badge-primary ">{genre}</span>))}
                                </div>
                                <h3 className="font-semibold text-xl mb-3">
                                    Additional Information
                                </h3>
                                <div className="grid grid-cols-3 gap-5 text-lg">
                                    <div>
                                        <p className="text-white/70">🗣️ Language</p>
                                        <p className="font-medium">{item?.language}</p>
                                    </div>
                                    <div>
                                        <p className="text-white/70">Type</p>
                                        <p className="font-medium">{item?.type}</p>
                                    </div>
                                    <div>
                                        <p className="text-white/70">Runtime</p>
                                        <p className="font-medium">{`${item?.runtime} minutes`}</p>
                                    </div>
                                    <div>
                                        <p className="text-white/70">Network</p>
                                        <p className="font-medium"> {(item?.network ? (<a className="underline underline-offset-2" href={item?.network?.officialSite}>{item?.network?.name + "," + item?.network?.country?.name} ➜</a>) : null) || item?.webChannel?.name} </p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div>
                                    <p className="text-white/70">Ended</p>
                                    <p className="font-medium">{item?.ended}</p>
                                </div>
                                <div>
                                    <p className="text-white/70">Schedule</p>
                                    <p className="font-medium">
                                        {item?.schedule ? item?.schedule?.time + ", " + item?.schedule?.days?.join(", ") : null}
                                    </p>
                                </div>
                            </div>
                        </div>
                        {item?.officialSite && (
                            <a href={item.officialSite} target="_blank" rel="noopener noreferrer" className="btn w-full mt-6 gap-2 rounded-xl px-6 font-semibold backdrop-blur-sm" style={{ backgroundColor: 'rgba(74, 0, 225, 0.1)' }}>
                                <span className="text-white">Visit Official Website</span>
                                <span className="text-white"><ArrowUpRight></ArrowUpRight></span>
                            </a>
                        )}
                    </div>

                </div>
            </dialog >
        </div >
    );
};

export default MovieCard;