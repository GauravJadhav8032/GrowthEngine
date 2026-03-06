// Hero section - Analytics Dashboard mockup graphic
export default function HeroDashboard() {
    return (
        <div className="relative w-full max-w-lg mx-auto">
            {/* Main card */}
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-5 relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-xs text-slate-400 font-medium">Total Revenue</p>
                        <p className="text-2xl font-bold text-slate-headline">$284,950</p>
                        <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-semibold bg-emerald-50 px-2 py-0.5 rounded-full mt-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                            </svg>
                            +34.2% vs last month
                        </span>
                    </div>
                    <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                        </svg>
                    </div>
                </div>

                {/* Chart bars */}
                <div className="flex items-end gap-1.5 h-24 mb-4">
                    {[35, 55, 45, 70, 60, 85, 75, 90, 65, 80, 95, 88].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                            <div
                                className={`w-full rounded-t-sm transition-all duration-500 ${i === 11 ? 'bg-primary' : i % 3 === 0 ? 'bg-blue-200' : 'bg-blue-100'
                                    }`}
                                style={{ height: `${h}%` }}
                            />
                        </div>
                    ))}
                </div>

                {/* Month labels */}
                <div className="flex gap-1.5 mb-4">
                    {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((m, i) => (
                        <div key={i} className="flex-1 text-center text-[9px] text-slate-400">{m}</div>
                    ))}
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-100">
                    <div>
                        <p className="text-xs text-slate-400">ROAS</p>
                        <p className="text-lg font-bold text-slate-headline">8.4x</p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-400">CAC</p>
                        <p className="text-lg font-bold text-slate-headline">$12.40</p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-400">CTR</p>
                        <p className="text-lg font-bold text-emerald-600">4.7%</p>
                    </div>
                </div>
            </div>

            {/* Floating badge - ROAS */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-slate-100 px-3 py-2 flex items-center gap-2 z-20">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                    </svg>
                </div>
                <div>
                    <p className="text-[10px] text-slate-400 leading-none">Avg. ROAS</p>
                    <p className="text-sm font-bold text-slate-headline">8.4x 🚀</p>
                </div>
            </div>

            {/* Floating badge - active campaigns */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg border border-slate-100 px-3 py-2 flex items-center gap-2 z-20">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <p className="text-xs font-semibold text-slate-headline">12 Active Campaigns</p>
            </div>

            {/* Background glow */}
            <div className="absolute inset-0 bg-primary/5 rounded-3xl scale-110 -z-10 blur-2xl" />
        </div>
    );
}
