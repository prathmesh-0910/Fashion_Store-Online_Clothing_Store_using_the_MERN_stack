import React from 'react'
import { Carousel } from 'antd' // ✅ Import Carousel from Ant Design
import { assets } from '../assets/assets'

const contentStyle = {
    height: '400px',
    color: '#fff',
    lineHeight: '400px',
    textAlign: 'center',
    background: '#364d79',
};

const Hero = () => {
    return (
        <div className='flex flex-col sm:flex-row border-gray-400'>
            <div className='w-full sm:w-2/2'>
                <Carousel autoplay dotPosition="bottom">
                    <div className="relative w-full">
                        <Carousel autoplay dotPosition="bottom">
                            {/* Slide 1 */}
                            <div className="relative">
                                <img
                                    src={assets.banner2}
                                    alt="Slide 1"
                                    className="w-full h-[500px] object-cover brightness-75"
                                />
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                                    <p className="text-sm md:text-base font-medium tracking-widest">NEW SEASON</p>
                                    <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-3">Latest Collection</h1>
                                    <p className="max-w-md text-sm md:text-lg">
                                        Discover our newest styles crafted for every occasion.
                                    </p>
                                </div>
                            </div>

                            {/* Slide 2 */}
                            <div className="relative">
                                <img
                                    src={assets.banner}
                                    alt="Slide 2"
                                    className="w-full h-[500px] object-cover brightness-75"
                                />
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                                    <p className="text-sm md:text-base font-medium tracking-widest">TRENDING NOW</p>
                                    <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-3">Fresh Arrivals</h1>
                                    <p className="max-w-md text-sm md:text-lg">
                                        Step into the season with our latest fashion drops.
                                    </p>
                                </div>
                            </div>

                            {/* Slide 3 */}
                            <div className="relative">
                                <img
                                    src={assets.hero_img}
                                    alt="Slide 3"
                                    className="w-full h-[500px] object-cover brightness-75"
                                />
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                                    <p className="text-sm md:text-base font-medium tracking-widest">STYLE UPDATE</p>
                                    <h1 className="text-3xl md:text-5xl font-bold mt-2 mb-3">Luxury You’ll Love</h1>
                                    <p className="max-w-md text-sm md:text-lg">
                                        Your wardrobe deserves the elegance of our premium designs.
                                    </p>
                                </div>
                            </div>
                        </Carousel>
                    </div>
                </Carousel>
            </div>
        </div>
    )
}

export default Hero
