"use client"

import Image from 'next/image'
import Link from 'next/link'
import { useSmoothScroll } from '../hooks/useSmothScroll'
import { FiMenu, FiX } from "react-icons/fi";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ItemMenu {
    name: string;
    link: string;
}

export const Navbar = () => {
    const scrollToSection = useSmoothScroll(-80);
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems: ItemMenu[] = [
        { name: 'Início', link: 'home' },
        { name: 'Benefícios', link: 'benefit' },
        { name: 'Sobre', link: 'about' },
        { name: 'Depoimentos', link: 'feedbacks' },
    ];

    return (
        <>
            <nav className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                scrolled
                    ? 'bg-[#020C1B]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
                    : 'bg-transparent'
            }`}>
                <div className="container flex items-center justify-between m-auto py-4 px-4">
                    <Link href="/" className="flex items-center gap-2">
                        <Image
                            src='/logo.webp'
                            alt="StartCrypto"
                            className="max-w-10 brightness-0 invert"
                            width={40}
                            height={40}
                        />
                        <span className='text-branco font-exo2 font-bold text-xl tracking-wide'>StartCrypto</span>
                    </Link>

                    <ul className='hidden lg:flex items-center gap-8 text-sm tracking-wide font-medium'>
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                <Link
                                    href="#"
                                    onClick={(e) => scrollToSection(e, item.link)}
                                    className='text-white/60 hover:text-white transition-colors duration-200 relative group py-1'
                                >
                                    {item.name}
                                    <span className='absolute -bottom-0.5 left-0 w-0 h-px bg-verde transition-all duration-300 group-hover:w-full' />
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="#"
                                onClick={(e) => scrollToSection(e, 'price')}
                                className='bg-verde hover:bg-verde-dark text-white text-xs font-semibold px-5 py-2 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-verde/25 hover:-translate-y-px'
                            >
                                Compre agora
                            </Link>
                        </li>
                    </ul>

                    <button
                        className='lg:hidden text-verde text-2xl cursor-pointer p-2'
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
                    >
                        {isOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className='fixed inset-0 z-[49] bg-[#020C1B]/98 backdrop-blur-2xl flex flex-col items-center justify-center'
                    >
                        <ul className="flex flex-col items-center gap-8">
                            {menuItems.map((item, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.07 + 0.1, duration: 0.3 }}
                                >
                                    <Link
                                        href="#"
                                        className='text-white/65 hover:text-white uppercase tracking-[0.2em] text-sm font-medium transition-colors'
                                        onClick={(e) => {
                                            scrollToSection(e, item.link);
                                            setIsOpen(false);
                                        }}
                                    >
                                        {item.name}
                                    </Link>
                                </motion.li>
                            ))}
                            <motion.li
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: menuItems.length * 0.07 + 0.1, duration: 0.3 }}
                            >
                                <Link
                                    href="#"
                                    onClick={(e) => {
                                        scrollToSection(e, 'price');
                                        setIsOpen(false);
                                    }}
                                    className='bg-verde text-white px-12 py-3.5 rounded-xl font-semibold uppercase tracking-wider text-sm hover:bg-verde-dark transition-colors'
                                >
                                    COMPRE AGORA
                                </Link>
                            </motion.li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
