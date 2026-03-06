const caseStudies = [
    {
        brand: 'GlowSkin Organics',
        category: 'Beauty & Skincare',
        description:
            'Scaled a bootstrapped skincare brand from ₹15L/month to ₹1.2Cr/month in under 90 days using Meta Ads + UGC creative testing.',
        stats: [
            { value: '8.2x', label: 'ROAS achieved' },
            { value: '340%', label: 'Revenue growth' },
            { value: '58%', label: 'CAC reduction' },
        ],
        color: 'from-blue-600 to-indigo-700',
        icon: '🌿',
    },
    {
        brand: 'UrbanFit Apparel',
        category: 'Fashion & Apparel',
        description:
            'Turned a struggling activewear brand into a D2C powerhouse with Google Shopping optimization and YouTube creator partnerships.',
        stats: [
            { value: '5.9x', label: 'ROAS achieved' },
            { value: '210%', label: 'Revenue growth' },
            { value: '72%', label: 'CTR improvement' },
        ],
        color: 'from-violet-600 to-purple-800',
        icon: '👟',
    },
];

export default function CaseStudies() {
    return (
        <section id="case-studies" className="py-20 md:py-28 bg-navy overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-blue-400 text-xs font-semibold tracking-widest uppercase mb-3">
                        Proof of Performance
                    </p>
                    <h2 className="text-white font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
                        Real Brands. Real Results.
                    </h2>
                    <p className="text-slate-400 text-base md:text-lg mt-4">
                        Not just claims — verified numbers from brands we've scaled.
                    </p>
                </div>

                {/* Case study cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {caseStudies.map((cs) => (
                        <div
                            key={cs.brand}
                            className={`relative rounded-2xl bg-gradient-to-br ${cs.color} p-8 overflow-hidden group hover:-translate-y-1 transition-transform duration-300`}
                        >
                            {/* Background decorations */}
                            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-x-8 -translate-y-16" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full translate-x-4 translate-y-12" />

                            {/* Content */}
                            <div className="relative z-10">
                                <span className="text-3xl mb-3 block">{cs.icon}</span>
                                <div className="mb-4">
                                    <span className="text-white/60 text-xs font-semibold uppercase tracking-widest">
                                        {cs.category}
                                    </span>
                                    <h3 className="text-white font-extrabold text-2xl mt-1">{cs.brand}</h3>
                                </div>
                                <p className="text-white/80 text-sm leading-relaxed mb-8">{cs.description}</p>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
                                    {cs.stats.map((stat) => (
                                        <div key={stat.label}>
                                            <p className="text-white font-extrabold text-2xl">{stat.value}</p>
                                            <p className="text-white/60 text-xs mt-0.5">{stat.label}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <div className="mt-6">
                                    <a
                                        href="#contact"
                                        className="inline-flex items-center gap-2 text-white font-semibold text-sm hover:gap-3 transition-all duration-200"
                                    >
                                        Get similar results
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
