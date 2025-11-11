import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const ProductTabs = () => {
    const { products } = useContext(ShopContext);
    const [activeTab, setActiveTab] = useState("bestseller");
    const [displayProducts, setDisplayProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (products.length > 0) {
            if (activeTab === "bestseller") {
                const bestProduct = products.filter((item) => item.bestseller);
                setDisplayProducts(bestProduct.slice(0, 4));
            } else {
                setDisplayProducts(products.slice(0, 4));
            }
        }
    }, [products, activeTab]);

    // Framer Motion Variants
    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.12 },
        },
        exit: { opacity: 0, y: -30, transition: { duration: 0.4 } },
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.4, ease: "easeOut" },
        },
    };

    return (
        <div className="my-16">
            {/* Section Heading */}
            <div className="text-center text-3xl py-8">
                <Title text1={"OUR"} text2={"COLLECTIONS"} />
                <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                    Explore our most popular and newest arrivals in one place.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex justify-center gap-8 sm:gap-12 mb-10">
                {["bestseller", "latest"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-2 text-sm sm:text-base font-medium border-b-2 transition-all duration-300 ${
                            activeTab === tab
                                ? "border-black text-black"
                                : "border-transparent text-gray-500 hover:text-black"
                        }`}
                    >
                        {tab === "bestseller" ? "Best Sellers" : "Latest Collection"}
                    </button>
                ))}
            </div>

            {/* Animated Product Grid */}
            <div className="relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6"
                    >
                        {/* Product Cards */}
                        {displayProducts.map((item) => (
                            <motion.div
                                key={item._id}
                                variants={cardVariants}
                                onClick={() => {
                                    window.scrollTo({ top: 0, behavior: "smooth" });
                                    navigate(`/product/${item._id}`);
                                }}
                                whileHover={{
                                    scale: 1.05,
                                    y: -5,
                                    boxShadow: "0px 12px 20px rgba(0,0,0,0.1)",
                                    transition: {
                                        type: "spring",
                                        stiffness: 250,
                                        damping: 15,
                                    },
                                }}
                                whileTap={{ scale: 0.97 }}
                                className="rounded-xl border overflow-hidden bg-white cursor-pointer"
                            >
                                <div className="relative overflow-hidden">
                                    <motion.img
                                        src={item.image[0]}
                                        alt={item.name}
                                        className="w-full h-64 object-cover rounded-t-xl transition-transform duration-500 ease-out"
                                        whileHover={{ scale: 1.1 }}
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <p className="text-sm sm:text-base font-medium text-gray-800 truncate group-hover:text-black">
                                        {item.name}
                                    </p>
                                    <p className="text-gray-500 text-sm mt-1">
                                        ₹{item.price.toLocaleString()}
                                    </p>
                                </div>
                            </motion.div>
                        ))}

                        {/* Explore More Card */}
                        <motion.div
                            onClick={() => {
                                window.scrollTo({ top: 0, behavior: "smooth" });
                                navigate("/collection");
                            }}
                            variants={cardVariants}
                            whileHover={{
                                scale: 1.05,
                                y: -5,
                                boxShadow: "0px 12px 20px rgba(0,0,0,0.1)",
                            }}
                            className="flex flex-col items-center justify-center border border-gray-300 rounded-xl cursor-pointer bg-gray-50 group transition-all duration-300"
                        >
                            <div className="flex flex-col items-center justify-center text-center px-4 py-10">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    className="w-10 h-10 text-gray-500 mb-2 group-hover:text-black transition-colors duration-300"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 4.5v15m7.5-7.5h-15"
                                    />
                                </svg>
                                <h3 className="text-lg font-semibold text-gray-700 group-hover:text-black transition-colors">
                                    Explore More
                                </h3>
                                <p className="text-gray-500 text-sm mt-1 group-hover:text-gray-700">
                                    View Full CollectionCollection
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ProductTabs;
