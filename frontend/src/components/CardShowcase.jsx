import React from "react";
import { Card } from "antd";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import Title from "./Title.jsx";

const categories = [
    { name: "Men", image: assets.men_category },
    { name: "Women", image: assets.women_category },
    { name: "Kids", image: assets.kid_category },
];

const CardShowcase = () => {
    const navigate = useNavigate();

    const handleCardClick = (categoryName) => {
        navigate("/collection", { state: { selectedCategory: categoryName } });
    };

    return (
        <div className="py-20 flex flex-col items-center justify-center">
            <div className="text-center text-3xl mb-10">
                <Title text1={"Explore the "} text2={"Categories"} />
            </div>

            <div className="flex flex-wrap justify-center gap-10 w-full max-w-6xl px-6">
                {categories.map((item, index) => (
                    <div
                        key={index}
                        onClick={() => handleCardClick(item.name)}
                        className="cursor-pointer transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.02]"
                    >
                        <Card
                            hoverable
                            bordered={false}
                            className="text-center w-80 border bg-white shadow-md rounded-2xl transition-all duration-300 hover:shadow-2xl"
                            bodyStyle={{ padding: "36px 28px" }}
                        >
                            <div className="flex flex-col items-center">
                                <div className="relative group">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-44 h-44 rounded-full object-cover border-4 border-gray-200 shadow-sm transition-transform duration-300 ease-in-out group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white text-base font-semibold tracking-wide">
                      Shop Now
                    </span>
                                    </div>
                                </div>
                                <h3 className="mt-6 text-xl font-semibold text-gray-800 group-hover:text-gray-900 transition-colors">
                                    {item.name}
                                </h3>
                                <p className="text-gray-500 mt-1 text-sm">
                                    Discover our exclusive {item.name.toLowerCase()} collection
                                </p>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CardShowcase;
