'use client'

import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion';
import { FaWhatsapp } from "react-icons/fa";
import { FiShield } from "react-icons/fi";
import { PiUsers } from "react-icons/pi";

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } }
};

const itemVariants = {
    hidden: { opacity: 0, x: -14 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
    }
};

const benefitList = [
    "Como abrir sua conta em uma corretora confiável e começar com segurança.",
    "Como funciona o mercado de criptomoedas e por que ele é tão promissor.",
    "O método que permite lucrar tanto na alta quanto na queda das moedas.",
    "Como investir com pouco (a partir de R$100) sem cair em armadilhas comuns.",
    "Como identificar as principais oportunidades e saber a hora certa de agir.",
    "O passo a passo pra transformar esse conhecimento em uma nova fonte de renda.",
];

const stats = [
    { value: '+1.200', label: 'alunos' },
    { value: '6', label: 'módulos' },
    { value: '7 dias', label: 'garantia' },
];

const Benefit = () => {
    return (
        <section className='w-full py-24 relative' id='benefit'>

            {/* ── Background Layer 1: Waves texture ── */}
            <Image
                src='/waves2.webp'
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                style={{ zIndex: 0, opacity: 0.08 }}
                width={1500}
                height={500}
            />

            {/* ── Background Layer 2: Top/Bottom fade ── */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, #020C1B 0%, transparent 18%, transparent 82%, #020C1B 100%)',
                    zIndex: 1,
                }}
            />

            {/* ── Background Layer 3: Verde glow — behind list area ── */}
            <div
                className="absolute pointer-events-none"
                style={{
                    top: '20%',
                    left: '-8%',
                    width: 600,
                    height: 600,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(14,184,160,0.07) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    zIndex: 1,
                }}
            />

            {/* ── Background Layer 4: Amber glow — behind image ── */}
            <div
                className="absolute pointer-events-none"
                style={{
                    top: '10%',
                    right: '-5%',
                    width: 400,
                    height: 400,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)',
                    filter: 'blur(70px)',
                    zIndex: 1,
                }}
            />

            {/* ── Content ── */}
            <div
                className="container m-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12"
                style={{ zIndex: 2, position: 'relative' }}
            >

                {/* ── Left: Text column ── */}
                <div className="w-full lg:w-[54%]">

                    {/* Section label */}
                    <span className='text-verde text-[11px] font-bold uppercase tracking-[0.22em]'>
                        O que você vai aprender
                    </span>

                    {/* Heading */}
                    <h2 className='font-exo2 text-3xl lg:text-[2.4rem] font-extrabold mt-3 mb-6 leading-[1.15] text-white'>
                        Mesmo que nunca tenha investido,{' '}
                        <span className='text-white/65 font-bold'>
                            em poucas horas você entende:
                        </span>
                    </h2>

                    {/* ── Stats strip — prova social inline ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                        className="flex items-center gap-5 mb-8 flex-wrap"
                    >
                        {stats.map((stat, i) => (
                            <React.Fragment key={i}>
                                <div className="flex items-baseline gap-1.5">
                                    <span
                                        className="font-extrabold text-[1.35rem] leading-none"
                                        style={{ fontFamily: 'var(--font-exo-2-sans)', color: '#E8F0FF' }}
                                    >
                                        {stat.value}
                                    </span>
                                    <span className="text-white/40 text-xs">{stat.label}</span>
                                </div>
                                {i < stats.length - 1 && (
                                    <span className="w-px h-4 bg-white/10" />
                                )}
                            </React.Fragment>
                        ))}
                    </motion.div>

                    {/* ── Benefit list ── */}
                    <motion.ul
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                        className='space-y-2'
                    >
                        {benefitList.map((item, index) => (
                            <motion.li
                                variants={itemVariants}
                                key={index}
                                className='group flex items-start gap-4 px-4 py-3.5 rounded-xl border transition-all duration-200 cursor-default'
                                style={{
                                    background: 'rgba(255,255,255,0.018)',
                                    borderColor: 'rgba(255,255,255,0.06)',
                                }}
                                whileHover={{
                                    backgroundColor: 'rgba(14,184,160,0.04)',
                                    borderColor: 'rgba(14,184,160,0.2)',
                                    transition: { duration: 0.15 },
                                }}
                            >
                                {/* Number badge */}
                                <span
                                    className='shrink-0 mt-0.5 w-5 text-[11px] font-extrabold font-exo2 leading-none'
                                    style={{ color: 'rgba(14,184,160,0.7)' }}
                                >
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                {/* Item text */}
                                <p className='text-[13.5px] leading-relaxed transition-colors duration-200'
                                    style={{ color: 'rgba(232,240,255,0.72)' }}
                                >
                                    {item}
                                </p>

                                {/* Right arrow — visible on hover */}
                                <span
                                    className='shrink-0 ml-auto mt-0.5 text-verde/0 group-hover:text-verde/40 transition-all duration-200 text-sm'
                                >
                                    →
                                </span>
                            </motion.li>
                        ))}
                    </motion.ul>

                    {/* ── WhatsApp support badge ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.55 }}
                        className='flex items-center gap-3 mt-5 p-4 rounded-xl w-fit'
                        style={{
                            background: 'rgba(16,185,129,0.06)',
                            border: '1px solid rgba(16,185,129,0.18)',
                        }}
                    >
                        <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                            style={{
                                background: 'rgba(16,185,129,0.12)',
                                border: '1px solid rgba(16,185,129,0.2)',
                            }}
                        >
                            <FaWhatsapp className='text-emerald-400 text-base' />
                        </div>
                        <div>
                            <p className='text-emerald-400 text-[13px] font-bold leading-tight'>
                                Suporte individual via WhatsApp
                            </p>
                            <p className='text-emerald-400/55 text-[11px] mt-0.5'>
                                Tire suas dúvidas diretamente com o professor
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* ── Right: Image + floating proof elements ── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.93, y: 16 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
                    className="lg:w-[42%] flex justify-center"
                >
                    <div className="relative w-full max-w-[340px]">

                        {/* Verde atmosphere glow behind image */}
                        <div
                            className="absolute pointer-events-none"
                            style={{
                                inset: '-20%',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(14,184,160,0.14) 0%, transparent 70%)',
                                filter: 'blur(50px)',
                                zIndex: 0,
                            }}
                        />

                        {/* Main image */}
                        <Image
                            src='/benefitHero.webp'
                            alt="Benefícios do curso StartCrypto"
                            width={500}
                            height={500}
                            className="w-full drop-shadow-2xl"
                            style={{ position: 'relative', zIndex: 1 }}
                        />

                        {/* ── Floating badge: Alunos (top-right) ── */}
                        <motion.div
                            initial={{ opacity: 0, x: 16, y: -8 }}
                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                            className="absolute top-6 -right-4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl shadow-2xl shadow-black/30"
                            style={{
                                background: 'rgba(8,18,40,0.92)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                backdropFilter: 'blur(16px)',
                                zIndex: 2,
                            }}
                        >
                            <div
                                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                                style={{
                                    background: 'rgba(245,158,11,0.15)',
                                    border: '1px solid rgba(245,158,11,0.25)',
                                }}
                            >
                                <PiUsers className='text-amarelo text-sm' />
                            </div>
                            <div>
                                <p className='text-white text-xs font-extrabold leading-none mb-0.5'
                                    style={{ fontFamily: 'var(--font-exo-2-sans)' }}>
                                    +1.200
                                </p>
                                <p className='text-white/40 text-[10px] leading-none'>alunos formados</p>
                            </div>
                        </motion.div>

                        {/* ── Floating badge: Garantia (bottom-left) ── */}
                        <motion.div
                            initial={{ opacity: 0, x: -16, y: 8 }}
                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                            className="absolute bottom-10 -left-4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl shadow-2xl shadow-black/30"
                            style={{
                                background: 'rgba(8,18,40,0.92)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                backdropFilter: 'blur(16px)',
                                zIndex: 2,
                            }}
                        >
                            <div
                                className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                                style={{
                                    background: 'rgba(14,184,160,0.12)',
                                    border: '1px solid rgba(14,184,160,0.25)',
                                }}
                            >
                                <FiShield className='text-verde text-sm' />
                            </div>
                            <div>
                                <p className='text-white text-xs font-extrabold leading-none mb-0.5'
                                    style={{ fontFamily: 'var(--font-exo-2-sans)' }}>
                                    7 dias
                                </p>
                                <p className='text-white/40 text-[10px] leading-none'>garantia total</p>
                            </div>
                        </motion.div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Benefit;
