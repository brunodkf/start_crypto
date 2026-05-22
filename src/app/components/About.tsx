"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion';

const paragraphs = [
    "Este curso foi criado para quem quer começar no mercado de criptomoedas da forma mais simples e prática possível.",
    "Você vai aprender, passo a passo, tudo o que precisa para dar seus primeiros passos com segurança: como criar conta em corretoras, fazer depósitos, comprar e vender criptomoedas, sacar para sua conta bancária e realizar transferências entre diferentes corretoras.",
    "Além disso, o curso também te ajuda a entender como escolher as melhores criptomoedas para investir, evitando erros comuns de quem está começando.",
    "É um conteúdo direto ao ponto, pensado para iniciantes que querem entrar no mercado cripto com clareza e confiança.",
];

const About = () => {
    return (
        <section className='w-full py-24' id='about'>
            <div className="container m-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-20">

                <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                    className="relative w-3/4 lg:w-[42%] flex items-center justify-center"
                >
                    <Image
                        src='/esfera2.webp'
                        alt=""
                        aria-hidden="true"
                        className="absolute opacity-20 scale-110"
                        style={{ zIndex: 0 }}
                        width={500}
                        height={500}
                    />
                    <Image
                        src='/rage.webp'
                        alt="Instrutor do curso StartCrypto"
                        className="drop-shadow-2xl"
                        style={{ zIndex: 1, position: 'relative' }}
                        width={500}
                        height={500}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                    className="lg:w-[52%] text-center lg:text-start"
                >
                    <span className='text-verde text-[11px] font-bold uppercase tracking-[0.2em]'>O Curso</span>
                    <h2 className='font-exo2 text-3xl lg:text-4xl font-extrabold mt-3 mb-7 text-white leading-tight'>
                        Sobre o Curso
                    </h2>

                    <div className="space-y-4">
                        {paragraphs.map((p, i) => (
                            <p key={i} className="text-white/65 text-[15px] leading-relaxed">
                                {p}
                            </p>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
