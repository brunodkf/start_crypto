"use client"

import Link from "next/link";
import { motion } from "framer-motion";

const checklist = [
    'Acesso vitalício ao conteúdo',
    'Sem mensalidades ou taxas ocultas',
    'Garantia de resultado em 7 dias',
    'Suporte individual via WhatsApp',
];

export const Price = () => {
    return (
        <section className="w-full py-24 relative" id="price">
            {/* Verde glow behind the card */}
            <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ zIndex: 0 }}
            >
                <div
                    style={{
                        width: 700,
                        height: 500,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(14,184,160,0.07) 0%, transparent 70%)',
                        filter: 'blur(80px)',
                    }}
                />
            </div>

            <div className="container mx-auto max-w-[480px] px-6 text-center relative" style={{ zIndex: 1 }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-flex items-center gap-2 text-amarelo text-[11px] font-bold uppercase tracking-[0.22em] mb-6 px-4 py-1.5 rounded-full border border-amarelo/20 bg-amarelo/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amarelo animate-pulse" />
                        Oferta por tempo limitado
                    </span>

                    <h2 className="font-exo2 text-4xl md:text-5xl font-extrabold text-white mb-3 leading-tight">
                        Não perca a oportunidade!
                    </h2>
                    <p className="text-white/50 mb-12 text-[15px]">
                        A jornada da sua vida começa agora.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="relative rounded-2xl p-8 shadow-2xl overflow-hidden"
                    style={{
                        background: 'rgba(255,255,255,0.025)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        backdropFilter: 'blur(20px)',
                    }}
                >
                    {/* Top gradient line — premium detail */}
                    <div
                        className="absolute top-0 left-0 right-0 h-px"
                        style={{ background: 'linear-gradient(90deg, transparent, rgba(14,184,160,0.6), transparent)' }}
                    />

                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span
                            className="text-[#020C1B] text-[11px] font-extrabold uppercase px-5 py-1.5 rounded-full tracking-widest"
                            style={{
                                background: '#F59E0B',
                                boxShadow: '0 4px 20px rgba(245,158,11,0.35)',
                            }}
                        >
                            75% de desconto
                        </span>
                    </div>

                    <div className="mt-6 mb-7">
                        <p className="text-white/30 line-through text-sm">De R$ 599,00</p>
                        <p className="text-white/50 text-xs uppercase tracking-widest mt-1 mb-1">Por apenas</p>

                        <div className="relative inline-block my-2">
                            <p className="text-8xl font-extrabold text-amarelo leading-none" style={{ fontFamily: 'var(--font-exo-2-sans)' }}>
                                R$ 97
                            </p>
                            <div
                                className="absolute inset-0 -z-10"
                                style={{
                                    background: 'rgba(245,158,11,0.12)',
                                    filter: 'blur(40px)',
                                    transform: 'scale(1.5)',
                                }}
                            />
                        </div>

                        <p className="text-white/35 text-xs mt-2">à vista no PIX ou parcelado no cartão</p>
                    </div>

                    {/* Checklist */}
                    <ul className="space-y-3 mb-8 text-left">
                        {checklist.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                                <span
                                    className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                                    style={{
                                        background: 'rgba(14,184,160,0.12)',
                                        border: '1px solid rgba(14,184,160,0.3)',
                                    }}
                                >
                                    <svg className="w-2.5 h-2.5 text-verde" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                        <path d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>

                    {/* Primary CTA */}
                    <Link
                        href="https://pay.kiwify.com.br/VcRA5uz"
                        className="group relative overflow-hidden inline-flex items-center justify-center w-full font-extrabold py-4 rounded-xl text-base tracking-wide transition-all duration-200 hover:-translate-y-0.5"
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

                    {/* Trust badges */}
                    <div className="flex justify-center items-center gap-6 text-xs text-white/35 mt-5">
                        <span className="flex items-center gap-1.5">
                            <svg className="w-3.5 h-3.5 text-verde/70" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                            Compra 100% segura
                        </span>
                        <span className="w-px h-3 bg-white/10" />
                        <span className="flex items-center gap-1.5">
                            <svg className="w-3.5 h-3.5 text-verde/70" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path d="M5 13l4 4L19 7" />
                            </svg>
                            Garantia de 7 dias
                        </span>
                    </div>
                </motion.div>

                {/* Payment methods */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-6"
                >
                    <p className="text-white/35 text-xs mb-3">Formas de pagamento aceitas:</p>
                    <div className="flex justify-center gap-3">
                        {['Cartão de crédito', 'PIX', 'Boleto'].map((method) => (
                            <span
                                key={method}
                                className="text-xs text-white/45 px-4 py-1.5 rounded-lg"
                                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                            >
                                {method}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Urgency bar */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-xs text-red-400/70 py-3 px-4 mt-6 rounded-xl"
                    style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.12)' }}
                >
                    ⚠️ Esta oferta especial é válida apenas por tempo limitado. Garanta já sua vaga!
                </motion.p>
            </div>
        </section>
    );
};
