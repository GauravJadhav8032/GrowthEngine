import HeroDashboard from '../components/HeroDashboard';

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20"
        >
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary-light via-blue-50/50 to-transparent" />
            <div className="absolute top-20 right-20 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-48 h-48 bg-indigo-100/30 rounded-full blur-2xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left: Content */}
                    <div className="animate-fade-in-up">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-primary-light text-primary text-xs font-semibold px-4 py-2 rounded-full mb-6">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                            Performance Marketing Agency
                        </div>

                        {/* Headline */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-headline leading-tight tracking-tight mb-6">
                            Scale Your E-commerce Brand With{' '}
                            <span className="gradient-text">Data-Driven Performance Marketing</span>
                        </h1>

                        {/* Subtext */}
                        <p className="text-slate-body text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                            We help D2C e-commerce brands achieve 5x–10x ROAS through precision paid ads,
                            UGC creatives, and conversion-optimized funnels — all backed by real data.
                        </p>

                        {/* Stats row */}
                        <div className="flex flex-wrap gap-6 mb-10">
                            {[
                                { value: '8.4x', label: 'Avg. ROAS' },
                                { value: '120+', label: 'Brands Scaled' },
                                { value: '$50M+', label: 'Ad Spend Managed' },
                            ].map((stat) => (
                                <div key={stat.label} className="flex flex-col">
                                    <span className="text-2xl font-extrabold text-primary">{stat.value}</span>
                                    <span className="text-xs text-slate-muted font-medium">{stat.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <a href="#contact" className="btn-primary text-base px-8 py-3.5">
                                Get My Growth Audit →
                            </a>
                            <a href="#case-studies" className="btn-secondary text-base px-8 py-3.5">
                                View Case Studies
                            </a>
                        </div>
                    </div>

                    {/* Right: Dashboard graphic */}
                    <div className="relative flex justify-center lg:justify-end animate-fade-in">
                        <HeroDashboard />
                    </div>
                </div>
            </div>
        </section>
    );
}
