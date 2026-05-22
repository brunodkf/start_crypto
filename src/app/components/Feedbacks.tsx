"use client"

import React from 'react'
import { motion } from 'framer-motion';
import ParticlesBackground from "@/app/components/ParticlesBackground";
import Carrousel from './Carrousel';

const testimonials = [
    {
        name: "Ana Souza",
        role: "Empreendedora Digital",
        text: "O curso foi um divisor de águas para mim. Em poucas semanas, compreendi os fundamentos das criptomoedas e já iniciei meus investimentos com confiança.",
    },
    {
        name: "Carlos Lima",
        role: "Analista Financeiro",
        text: "Graças às aulas claras e objetivas do Rodrigo, consegui entender o mercado de criptomoedas e identificar boas oportunidades de investimento.",
    },
    {
        name: "Mariana Oliveira",
        role: "Consultora de Negócios",
        text: "O professor Rodrigo tornou simples um assunto complexo. Agora, me sinto preparada para explorar o universo das criptomoedas e expandir meu portfólio.",
    },
    {
        name: "Ricardo Mendes",
        role: "Investidor Iniciante",
        text: "Nunca imaginei que entender criptomoedas seria tão acessível. O Rodrigo explica tudo de forma didática e prática.",
    }
];

const Feedbacks = () => {
    return (
        <section className='w-full py-24 relative overflow-hidden' id='feedbacks'>
            <ParticlesBackground />

            <div className="container m-auto px-4 text-center relative" style={{ zIndex: 10 }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
                >
                    <span className='text-verde text-[11px] font-bold uppercase tracking-[0.2em]'>Depoimentos</span>
                    <h2 className='font-exo2 text-3xl lg:text-4xl font-extrabold text-white mt-3 mb-3 leading-tight'>
                        O que nossos alunos dizem
                    </h2>
                    <p className='text-white/60 text-[15px] max-w-lg mx-auto'>
                        Descubra como nosso curso transformou a vida financeira de centenas de pessoas
                    </p>
                </motion.div>

                <Carrousel depoimentos={testimonials} />
            </div>
        </section>
    );
};

export default Feedbacks;
