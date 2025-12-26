import { Link } from "react-router";

const Home = () => {
    return (
        <div className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
            {/* Hero Background Image */}
            <div
                className="absolute inset-0 z-0 scale-105 animate-subtle-zoom"
                style={{
                    backgroundImage: `url('https://i.pinimg.com/736x/bd/06/02/bd06029476e5b9ad784c2d464ad77c1f.jpg')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-900/60 via-brand-800/40 to-transparent"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/20 backdrop-blur-md border border-brand-400/30 text-brand-100 text-sm font-semibold tracking-wide">
                        <span className="flex h-2 w-2 rounded-full bg-brand-400 animate-pulse"></span>
                        Reconnecting you with what matters
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.1] tracking-tight">
                        Lost it? <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-100">FoundIt.</span>
                    </h1>

                    <p className="text-xl text-brand-50/80 max-w-xl leading-relaxed font-medium">
                        The ultimate community platform for recovering lost belongings and returning found items. Simple, secure, and fast.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link
                            to="/lost"
                            className="px-8 py-4 bg-white text-brand-700 font-bold rounded-2xl hover:bg-brand-50 hover:scale-105 transition-all shadow-xl shadow-brand-900/20"
                        >
                            Report Lost Item
                        </Link>
                        <Link
                            to="/found"
                            className="px-8 py-4 bg-brand-500/20 backdrop-blur-md border-2 border-white/30 text-white font-bold rounded-2xl hover:bg-white/10 hover:scale-105 transition-all"
                        >
                            Report Found Item
                        </Link>
                    </div>
                </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </div>
    );
};

export default Home;
