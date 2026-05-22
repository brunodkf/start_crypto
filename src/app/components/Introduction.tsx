"use client"

import React from 'react'
import { motion } from 'framer-motion';

const Introduction = () => {
    return (
        <section className='w-full py-20' id='introduction'>
            <div className="container m-auto px-4">
                <div className="flex items-center gap-4 mb-14">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/10" />
                    <span className="text-verde text-[11px] uppercase tracking-[0.28em] font-bold whitespace-nowrap">
                        sua oportunidade
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/10" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <h2 className='font-exo2 text-3xl lg:text-[2.6rem] font-bold text-white leading-tight mb-5'>
                        Você já ouviu falar sobre criptomoedas,{' '}
                        <span className="text-amarelo">mas não sabe por onde começar?</span>
                    </h2>
                    <p className='text-white/65 text-base leading-relaxed lg:text-lg'>
                        Nosso curso de introdução é perfeito para você. Vamos guiá-lo através dos conceitos fundamentais e ajudá-lo a dar os primeiros passos no universo das criptos.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Introduction;
