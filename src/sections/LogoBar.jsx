const logos = [
    { name: 'GlowSkin', initial: 'G', bg: '#4A7C6F' },
    { name: 'Clove', initial: 'C', bg: '#D4B896' },
    { name: 'UrbanFit', initial: 'U', bg: '#5B8DB8' },
    { name: 'SoulFit', initial: 'S', bg: '#7ABFB8' },
    { name: 'Circul', initial: 'C', bg: '#8BA8C4' },
    { name: 'Brew & Blend', initial: 'B', bg: '#8B9DA6' },
    { name: 'Craft', initial: 'C', bg: '#7BA891' },
    { name: 'Sprint', initial: 'S', bg: '#C8B26E' },
    { name: 'Luxe', initial: 'L', bg: '#A8BE8F' },
];

function LogoItem({ logo }) {
    return (
        <div className="flex-shrink-0 flex items-center gap-2 px-6 group">
            <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold opacity-60 group-hover:opacity-90 transition-opacity"
                style={{ backgroundColor: logo.bg }}
            >
                {logo.initial}
            </div>
            <span className="text-slate-400 font-semibold text-sm whitespace-nowrap group-hover:text-slate-600 transition-colors">
                {logo.name}
            </span>
        </div>
    );
}

export default function LogoBar() {
    return (
        <section className="py-12 bg-slate-bg border-y border-slate-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
                <p className="section-label">Trusted by Industry Leaders</p>
            </div>

            {/* Marquee container */}
            <div className="overflow-hidden relative">
                {/* Gradient fades on sides */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-bg to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-bg to-transparent z-10 pointer-events-none" />

                <div className="flex animate-marquee w-max">
                    {/* Duplicate logos for seamless loop */}
                    {[...logos, ...logos].map((logo, i) => (
                        <LogoItem key={i} logo={logo} />
                    ))}
                </div>
            </div>
        </section>
    );
}
