"use client"

import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import 'swiper/css/pagination';

import { MdOutlineFormatQuote } from "react-icons/md";

interface Depoimento {
    name: string;
    role: string;
    text: string;
}

type DepoimentosProps = {
    depoimentos: Depoimento[];
};

export function Carrousel({ depoimentos }: DepoimentosProps) {
    return (
        <Swiper
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            pagination={{ clickable: true }}
            autoplay={{
                delay: 4000,
                disableOnInteraction: false,
            }}
            breakpoints={{
                0: {
                    slidesPerView: 1,
                    spaceBetween: 16,
                },
                640: {
                    slidesPerView: 1.3,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2.4,
                    spaceBetween: 24,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 28,
                },
            }}
            modules={[Navigation, Pagination, Autoplay]}
            className="testimonials w-full mt-10"
        >
            {depoimentos.map((item, index) => (
                <SwiperSlide
                    key={index}
                    className="min-h-[280px] p-6 flex flex-col text-start text-white relative"
                >
                    {/* Top: quote icon + stars */}
                    <div className="flex items-start justify-between mb-5">
                        <MdOutlineFormatQuote className='text-amarelo text-4xl opacity-60' />
                        <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <span key={i} className="text-amarelo text-sm leading-none">★</span>
                            ))}
                        </div>
                    </div>

                    {/* Quote text */}
                    <p className='text-white/75 text-sm leading-relaxed flex-1 mb-6'>
                        &ldquo;{item.text}&rdquo;
                    </p>

                    {/* Author */}
                    <div className='flex items-center gap-3'>
                        <div
                            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                            style={{
                                background: 'rgba(245,158,11,0.12)',
                                border: '1px solid rgba(245,158,11,0.25)',
                            }}
                        >
                            <span className='text-amarelo text-sm font-extrabold uppercase'>
                                {item.name[0]}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold font-exo2 text-white">
                                {item.name}
                            </h3>
                            <p className='text-white/50 text-xs'>{item.role}</p>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default Carrousel;
