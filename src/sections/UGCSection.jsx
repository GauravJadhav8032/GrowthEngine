// UGC creative mockup card component used in the UGC section
function UGCMockupCard({ title, stat, label, badge }) {
    return (
        <div className="relative bg-white rounded-2xl shadow-xl border border-slate-100 p-4 w-52">
            {badge && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {badge}
                </span>
            )}
            {/* Creative preview */}
            <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <svg className="w-10 h-10 text-primary opacity-60" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
                <span className="absolute bottom-2 left-2 bg-white/90 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded">
                    UGC Creative
                </span>
            </div>
            <p className="text-slate-body text-xs font-medium mb-1">{title}</p>
            <p className="text-primary text-xl font-extrabold">{stat}</p>
            <p className="text-slate-400 text-[10px]">{label}</p>
        </div>
    );
}

const checklistItems = [
    'Script-to-shoot video production pipeline',
    'Creator sourcing & campaign management',
    'A/B testing across 4–6 creative variants',
    'Performance-based iteration every 7 days',
    'Platform-native formats: Reels, TikTok, YouTube Shorts',
    'Direct integration with Meta & Google ad accounts',
];

export default function UGCSection() {
    return (
        <section className="py-20 md:py-28 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left: Content */}
                    <div>
                        <p className="section-label">UGC Production</p>
                        <h2 className="section-heading mb-5">
                            Creatives That Convert,{' '}
                            <span className="gradient-text">Not Just Look Good</span>
                        </h2>
                        <p className="section-subtext mb-8">
                            We build an always-on UGC machine for your brand — sourcing creators,
                            scripting winning hooks, and iterating on performance data weekly.
                        </p>

                        <ul className="space-y-3">
                            {checklistItems.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                                        <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span className="text-slate-body text-sm">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8">
                            <a href="#contact" className="btn-primary">
                                Start Your UGC Engine →
                            </a>
                        </div>
                    </div>

                    {/* Right: Mockup cards */}
                    <div className="relative flex justify-center items-center gap-4 py-8">
                        {/* Background blob */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl opacity-50" />

                        <div className="relative z-10 flex gap-5 items-end">
                            <div className="mb-6">
                                <UGCMockupCard
                                    title="Summer Campaign #1"
                                    stat="6.8x ROAS"
                                    label="Meta Ads · 14 days"
                                    badge="Top Performer"
                                />
                            </div>
                            <UGCMockupCard
                                title="Creator Collaboration #4"
                                stat="4.2% CTR"
                                label="Google Ads · 7 days"
                            />
                        </div>

                        {/* Floating stats badge */}
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white shadow-lg border border-slate-100 rounded-xl px-4 py-2 flex items-center gap-3 z-20">
                            <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-400">Creatives tested per month</p>
                                <p className="text-sm font-bold text-slate-headline">200+ variants →</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
