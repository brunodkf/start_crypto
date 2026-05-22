import React from 'react'

const Footer = () => {
    return (
        <footer className="py-12 mt-8 border-t border-white/5">
            <div className="container mx-auto px-4 text-center">
                <h2 className="font-exo2 text-lg font-bold text-white mb-2">StartCrypto</h2>
                <p className="text-sm text-white/35 max-w-sm mx-auto">
                    Aprenda sobre o mercado de criptomoedas de forma simples, direta e segura.
                </p>

                <div className="mt-8 pt-6 border-t border-white/5 text-xs text-white/25">
                    <p>© {new Date().getFullYear()} StartCrypto. Todos os direitos reservados.</p>
                    <p className="mt-2">
                        Desenvolvido por{' '}
                        <a
                            href='https://brunodkf.netlify.app/'
                            target='_blank'
                            rel="noopener noreferrer"
                            className="text-verde/70 hover:text-verde transition-colors font-medium"
                        >
                            Bruno Furtado
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
