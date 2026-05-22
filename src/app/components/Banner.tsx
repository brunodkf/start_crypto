"use client"

import React from 'react'
import Image from 'next/image';
import { HiOutlineChevronDoubleDown } from "react-icons/hi";
import Link from 'next/link';
import { useSmoothScroll } from '../hooks/useSmothScroll';
import { motion } from 'framer-motion';
import { useCrypto } from '../context/CriptoContext';
import { IoMdTrendingDown, IoMdTrendingUp } from "react-icons/io";

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }
    }
};

const formatCurrency = (value: number): string =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: value >= 1000 ? 0 : 2,
    }).format(value);

interface CoinCardProps {
    symbol: string;
    image: string;
    price: number;
    change: number;
    delay: number;
}

function CoinCard({ symbol, image, price, change, delay }: CoinCardProps) {
    const isPositive = change >= 0;
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/8 shadow-xl shadow-black/30"
            style={{ background: 'rgba(8, 18, 40, 0.85)' }}
        >
            <Image
                src={image}
                alt={symbol}
                width={28}
                height={28}
                className="rounded-full shrink-0"
            />
            <div className="flex-1 min-w-0">
                <p className="text-white/40 text-[10px] uppercase tracking-widest leading-none mb-0.5 font-semibold">
                    {symbol}
                </p>
                <p className="text-white text-sm font-bold leading-tight truncate">
                    {formatCurrency(price)}
                </p>
            </div>
            <div className={`flex items-center gap-0.5 text-[11px] font-bold shrink-0 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                {isPositive
                    ? <IoMdTrendingUp className="text-sm" />
                    : <IoMdTrendingDown className="text-sm" />
                }
                <span>{isPositive ? '+' : ''}{change.toFixed(2)}%</span>
            </div>
        </motion.div>
    );
}

function CoinCardSkeleton() {
    return (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/5 animate-pulse"
            style={{ background: 'rgba(8, 18, 40, 0.6)' }}>
            <div className="w-7 h-7 rounded-full bg-white/8 shrink-0" />
            <div className="flex-1 space-y-1.5">
                <div className="w-8 h-2 rounded bg-white/8" />
                <div className="w-16 h-3.5 rounded bg-white/5" />
            </div>
            <div className="w-12 h-3 rounded bg-white/5" />
        </div>
    );
}

export const Banner = () => {
    const scrollToSection = useSmoothScroll(-80);
    const { cryptos, isLoading } = useCrypto();

    return (
        <section className='relative w-full min-h-screen flex items-center overflow-hidden' id='home'>

            {/* ── Background Layer 1: Base color (handled by bg-global on main) ── */}

            {/* ── Background Layer 2: Subtle grid ── */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.024) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.024) 1px, transparent 1px)
                    `,
                    backgroundSize: '64px 64px',
                    maskImage: 'radial-gradient(ellipse 110% 110% at 60% 40%, black 20%, transparent 80%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 110% 110% at 60% 40%, black 20%, transparent 80%)',
                    zIndex: 0,
                }}
            />

            {/* ── Background Layer 3: Glow blobs ── */}
            {/* Verde glow – top right (near crypto image area) */}
            <div
                className="absolute pointer-events-none"
                style={{
                    top: '-15%',
                    right: '-5%',
                    width: 750,
                    height: 750,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(14,184,160,0.12) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    zIndex: 0,
                }}
            />
            {/* Amber glow – bottom left (warm accent) */}
            <div
                className="absolute pointer-events-none"
                style={{
                    bottom: '-10%',
                    left: '-5%',
                    width: 550,
                    height: 550,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: 0,
                }}
            />
            {/* Center subtle haze */}
            <div
                className="absolute pointer-events-none"
                style={{
                    top: '30%',
                    left: '40%',
                    width: 500,
                    height: 500,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(14,184,160,0.05) 0%, transparent 70%)',
                    filter: 'blur(100px)',
                    zIndex: 0,
                }}
            />

            {/* ── Background Layer 4: Film grain / noise ── */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ opacity: 0.018, zIndex: 0 }}
                aria-hidden="true"
            >
                <filter id='hero-noise'>
                    <feTurbulence type='fractalNoise' baseFrequency='0.68' numOctaves='4' stitchTiles='stitch' />
                    <feColorMatrix type='saturate' values='0' />
                </filter>
                <rect width='100%' height='100%' filter='url(#hero-noise)' />
            </svg>

            {/* ── Background Layer 5: Bottom fade to page bg ── */}
            <div
                className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{
                    height: 200,
                    background: 'linear-gradient(to top, #020C1B, transparent)',
                    zIndex: 0,
                }}
            />

            {/* ── Main content ── */}
            <div className="container relative flex flex-col lg:flex-row m-auto py-28 lg:py-16 items-center justify-between px-4 gap-10 lg:gap-8 w-full" style={{ zIndex: 1 }}>

                {/* Left: Text content */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full lg:w-[52%] flex flex-col items-center lg:items-start"
                >
                    <motion.div variants={itemVariants}>
                        <span className="inline-flex items-center gap-2 text-verde text-[11px] font-bold uppercase tracking-[0.18em] mb-6 px-3.5 py-1.5 rounded-full border border-verde/25 bg-verde/6">
                            <span className="w-1.5 h-1.5 rounded-full bg-verde animate-pulse" />
                            Método validado por +1.200 alunos
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className='font-exo2 text-center text-[2.6rem] lg:text-start lg:text-[4rem] font-extrabold leading-[1.05] tracking-tight text-white'
                    >
                        Comece Sua Jornada{' '}
                        <br className="hidden lg:block" />
                        nas{' '}
                        <span className='text-amarelo'>Criptomoedas</span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="py-6 max-w-[480px] text-center lg:text-start text-white/70 text-[15px] leading-relaxed"
                    >
                        Aprenda os conceitos essenciais, descubra as melhores práticas de segurança e dê os primeiros passos para investir com confiança no mercado de criptomoedas.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <Link
                            href="#"
                            onClick={(e) => scrollToSection(e, 'price')}
                            className="bg-verde hover:bg-verde-dark text-white font-bold px-8 py-4 rounded-xl text-sm uppercase tracking-wider transition-all duration-200 hover:shadow-2xl hover:shadow-verde/25 hover:-translate-y-0.5 text-center"
                        >
                            Compre agora
                        </Link>
                        <Link
                            href="#"
                            onClick={(e) => scrollToSection(e, 'about')}
                            className="border border-white/10 hover:border-white/22 text-white/75 hover:text-white font-semibold px-8 py-4 rounded-xl text-sm uppercase tracking-wider transition-all duration-200 text-center"
                        >
                            Saiba mais
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Right: Image + Live coin cards */}
                <div className="w-full lg:w-[44%] flex flex-col items-center gap-4">

                    {/* Hero image with floating animation */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.93, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                        className="w-full"
                    >
                        <motion.div
                            animate={{ y: [0, -14, 0] }}
                            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Image
                                src='/teste3.webp'
                                alt="Criptomoedas - StartCrypto"
                                className="w-full drop-shadow-2xl"
                                width={700}
                                height={600}
                                priority
                            />
                        </motion.div>
                    </motion.div>

                    {/* Live price cards — 2×2 grid */}
                    <div className="grid grid-cols-2 gap-2.5 w-full">
                        {isLoading
                            ? Array.from({ length: 4 }).map((_, i) => <CoinCardSkeleton key={i} />)
                            : cryptos.map((coin, i) => (
                                <CoinCard
                                    key={coin.id}
                                    symbol={coin.symbol}
                                    image={coin.image}
                                    price={coin.current_price}
                                    change={coin.price_change_percentage_24h}
                                    delay={0.75 + i * 0.1}
                                />
                            ))
                        }
                    </div>

                    {/* Live indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.3, duration: 0.5 }}
                        className="flex items-center gap-1.5"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-white/30 text-[11px] font-medium tracking-wide">
                            Dados ao vivo · Atualizado a cada 60s
                        </span>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="hidden lg:flex items-center justify-center absolute bottom-8 w-full"
                style={{ zIndex: 1 }}
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <Link href="#" onClick={(e) => scrollToSection(e, 'introduction')}>
                    <HiOutlineChevronDoubleDown className='text-3xl border border-white/10 p-2 rounded-full text-white/25 hover:text-white/50 hover:border-white/25 transition-colors cursor-pointer' />
                </Link>
            </motion.div>
        </section>
    );
};
