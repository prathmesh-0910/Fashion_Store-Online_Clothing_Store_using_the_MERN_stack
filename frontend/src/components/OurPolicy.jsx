import React from 'react';
import { assets } from '../assets/assets';
import Title from "./Title.jsx";

const policies = [
    {
        icon: assets.exchange_icon,
        title: 'Easy Exchange Policy',
        desc: 'Enjoy a smooth and hassle-free product exchange process.',
    },
    {
        icon: assets.quality_icon,
        title: '7 Days Return Policy',
        desc: 'Shop confidently with our 7-day free return policy.',
    },
    {
        icon: assets.support_img,
        title: '24/7 Customer Support',
        desc: 'Our support team is always here to assist you — anytime, anywhere.',
    },
];

const OurPolicy = () => {
    return (
        <section className=" py-20 px-6">
            <div className="max-w-6xl mx-auto text-center">
                <div className="text-center text-3xl mb-10">
                    <Title text1={"Our"} text2={"Policy"} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
                    {policies.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-md  transition-all duration-300 p-8 flex flex-col items-center text-center "
                        >
                            <img
                                src={item.icon}
                                alt={item.title}
                                className="w-14 h-14 mb-5 transition-transform duration-300 hover:scale-110"
                            />
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                {item.title}
                            </h3>
                            <p className="text-gray-500 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurPolicy;
