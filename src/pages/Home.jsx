import { useState } from "react";
import Banner1 from "../../src/assets/banner_image.png";
import Banner2 from "../../src/assets/banner_image2.jpg";
import { Link } from "react-router";
import btnMask from "../assets/btn-mask.svg";
import useRandom from "../hooks/useRandom";

const Home = () => {
    const randomNumber = useRandom(10);
    const Banner = randomNumber % 2 === 0 ? Banner1 : Banner2;

    return (
        <div className="w-full min-h-screen flex justify-center items-center" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url(${Banner})`, backgroundSize: "cover", backgroundRepeat: "no-repeat" }}>
            <div className="text-center text-white ">
                <div className="w-3xl">
                    <h1 className="text-5xl font-bold">Stop searching for the hype. <br /> Start watching it.</h1>
                    <p className="py-6">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ab, accusantium quisquam. Tempora quidem recusandae error, sit odit provident, id illum, distinctio blanditiis mollitia eligendi iusto. Velit vel officia voluptas placeat.
                    </p>
                    {/* I dont know how did the weird effect it gained. Its Allah's grace */}
                    <div className="text-blue-300 aura aura-lg aura-dual">
                        <Link to="/movies" className="relative flex items-center justify-center transition-all hover:scale-105 active:scale-95 ">
                            <img src={btnMask} alt="" className="w-[360px] pointer-events-none transition-all"/>
                            <span className="absolute flex items-center justify-center text-white font-bold text-2xl pb-1">
                                Watch out the shows Now
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;