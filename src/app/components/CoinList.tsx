"use client"

import React from 'react'
import { useCrypto } from '../context/CriptoContext';
import { motion } from 'framer-motion';
import { IoMdTrendingDown, IoMdTrendingUp } from "react-icons/io";
import Image from 'next/image';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
    }
};

function CoinSkeleton() {
    return (
        <div className='flex-1 min-w-[180px] animate-pulse rounded-xl border border-white/5 bg-white/2 p-5'>
            <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-white/8" />
                <div className="space-y-2">
                    <div className="w-10 h-3 rounded bg-white/8" />
                    <div className="w-16 h-2.5 rounded bg-white/5" />
                </div>
            </div>
            <div className="w-24 h-5 rounded bg-white/8 mb-2" />
            <div className="w-14 h-3.5 rounded bg-white/5" />
        </div>
    );
}

const formatCurrency = (value: number): string =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

const CoinList = () => {
    const { cryptos, isLoading } = useCrypto();

    return (
        <section className="w-full py-10" id='coins'>
            <div className="container m-auto px-4">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-between gap-4"
                >
                    {isLoading
                        ? Array.from({ length: 4 }).map((_, i) => <CoinSkeleton key={i} />)
                        : cryptos.map((item, index) => {
                            const isPositive = item.price_change_percentage_24h >= 0;
                            return (
                                <motion.div
                                    variants={cardVariants}
                                    key={index}
                                    className='group flex-1 min-w-[180px] max-w-[280px] mx-auto sm:mx-0 p-5 rounded-xl border border-white/6 bg-white/2 hover:border-verde/25 hover:bg-white/4 transition-all duration-300 cursor-default'
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src={item.image}
                                                alt={item.symbol}
                                                className="w-9 h-9 rounded-full"
                                                width={36}
                                                height={36}
                                            />
                                            <div>
                                                <p className='uppercase text-white font-semibold text-sm tracking-wide'>{item.symbol}</p>
                                                <p className='text-white/35 text-xs capitalize'>{item.id}</p>
                                            </div>
                                        </div>
                                        <span className='text-white/25 text-xs font-medium'>24h</span>
                                    </div>

                                    <div className="flex items-end justify-between">
                                        <div>
                                            <p className='text-xl font-bold text-white'>{formatCurrency(item.current_price)}</p>
                                            <p className={`text-sm font-medium mt-0.5 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                                                {isPositive ? '+' : ''}{item.price_change_percentage_24h.toFixed(2)}%
                                            </p>
                                        </div>
                                        {isPositive
                                            ? <IoMdTrendingUp className='text-emerald-400 text-2xl opacity-60 group-hover:opacity-100 transition-opacity' />
                                            : <IoMdTrendingDown className='text-red-400 text-2xl opacity-60 group-hover:opacity-100 transition-opacity' />
                                        }
                                    </div>
                                </motion.div>
                            );
                        })
                    }
                </motion.div>
            </div>
        </section>
    );
};

export default CoinList;
