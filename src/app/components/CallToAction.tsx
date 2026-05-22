"use client"

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { motion } from 'framer-motion';
import { FiTarget } from "react-icons/fi";
import { PiMedalLight } from "react-icons/pi";
import { TbCurrencyDollar } from "react-icons/tb";

const features = [
    { icon: FiTarget, label: 'Método Comprovado' },
    { icon: PiMedalLight, label: 'Acesso Vitalício' },
    { icon: TbCurrencyDollar, label: 'Resultado Garantido' },
];

const CallToAction = () => {
    return (
        <section className='relative w-full py-32 flex items-center justify-center overflow-hidden' id='cta'>
            <Image
                src='/group1.webp'
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ zIndex: 0, opacity: 0.12 }}
                width={1500}
                height={500}
            />
            {/* Dark overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, #020C1B 0%, rgba(2,12,27,0.7) 50%, #020C1B 100%)',
                    zIndex: 0,
                }}
            />
            {/* Amber glow */}
            <div
                className="absolute pointer-events-none"
                style={{
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 600,
                    height: 400,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    zIndex: 0,
                }}
            />

            <div className="container m-auto px-4 text-center" style={{ zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
                >
                    <h2 className='font-exo2 text-4xl md:text-5xl font-extrabold leading-tight mb-5 text-white'>
                        Sua <span className='text-amarelo'>Liberdade Financeira</span> começa AGORA!
                    </h2>

                    <p className='mx-auto text-[15px] text-white/65 max-w-lg mb-10'>
                        Não deixe para amanhã a decisão que pode mudar sua vida para sempre.{' '}
                        <strong className="text-white/85 font-semibold">Centenas já transformaram suas vidas</strong>{' '}
                        — agora é a SUA vez!
                    </p>

                    <div className="flex justify-center gap-10 sm:gap-16 mb-12">
                        {features.map(({ icon: Icon, label }, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                                className='flex flex-col items-center gap-3'
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                                    style={{
                                        background: 'rgba(245,158,11,0.1)',
                                        border: '1px solid rgba(245,158,11,0.22)',
                                    }}
                                >
                                    <Icon className='text-xl text-amarelo' />
                                </div>
                                <h3 className='text-xs font-semibold text-white/70 tracking-wide'>{label}</h3>
                            </motion.div>
                        ))}
                    </div>

                    <Link
                        href="https://pay.kiwify.com.br/VcRA5uz"
                        className="group relative overflow-hidden inline-flex items-center justify-center font-extrabold px-10 py-4 rounded-xl text-base tracking-wide transition-all duration-200 hover:-translate-y-0.5"
                        style={{
                            background: '#F59E0B',
                            color: '#020C1B',
                            boxShadow: '0 8px 30px rgba(245,158,11,0.25)',
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(245,158,11,0.40)';
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(245,158,11,0.25)';
                        }}
                    >
                        Quero começar agora mesmo!
                        <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;
