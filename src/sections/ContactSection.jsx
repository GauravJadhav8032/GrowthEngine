import { useState } from 'react';

const adSpendOptions = [
    'Under ₹1L/month',
    '₹1L – ₹5L/month',
    '₹5L – ₹15L/month',
    '₹15L – ₹50L/month',
    '₹50L+/month',
];

export default function ContactSection() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        website: '',
        adSpend: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="contact" className="py-20 md:py-28 bg-slate-bg relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-100/30 rounded-full blur-2xl translate-y-24 -translate-x-24" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Left: Contact info */}
                    <div>
                        <p className="section-label">Get In Touch</p>
                        <h2 className="section-heading mb-4">
                            Ready to Scale <span className="gradient-text">Profitably?</span>
                        </h2>
                        <p className="section-subtext mb-8">
                            Stop guessing. Start growing. Book your free 30-minute strategy audit today
                            and let's look at your numbers together.
                        </p>

                        {/* Contact details */}
                        <div className="space-y-4">
                            <a
                                href="tel:+919876543210"
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary-dark transition-colors">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                </div>
                                <span className="text-slate-headline font-semibold text-lg group-hover:text-primary transition-colors">
                                    +91 98765 43210
                                </span>
                            </a>

                            <a
                                href="mailto:hello@growthengine.in"
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary-dark transition-colors">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                    </svg>
                                </div>
                                <span className="text-slate-headline font-semibold text-lg group-hover:text-primary transition-colors">
                                    hello@growthengine.in
                                </span>
                            </a>
                        </div>

                        {/* Trust badges */}
                        <div className="mt-10 flex flex-wrap gap-4">
                            {['120+ Brands Scaled', '$50M+ Ad Spend', '8.4x Avg ROAS'].map((badge) => (
                                <div
                                    key={badge}
                                    className="bg-white border border-slate-border rounded-full px-4 py-2 text-sm font-semibold text-slate-headline"
                                >
                                    ✅ {badge}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Contact form */}
                    <div className="bg-white rounded-2xl border border-slate-border p-8 shadow-sm">
                        {submitted ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-slate-headline font-bold text-xl mb-2">Audit Request Sent!</h3>
                                <p className="text-slate-body text-sm">
                                    We'll reach out within 24 hours to schedule your growth audit call.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-body mb-1.5">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="John Doe"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-border text-sm text-slate-headline placeholder-slate-400 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-body mb-1.5">
                                            Work Email
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="john@company.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-border text-sm text-slate-headline placeholder-slate-400 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-body mb-1.5">
                                        Website URL
                                    </label>
                                    <input
                                        type="url"
                                        name="website"
                                        placeholder="https://www.yourbrand.com"
                                        value={form.website}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-border text-sm text-slate-headline placeholder-slate-400 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-body mb-1.5">
                                        Monthly Ad Spend
                                    </label>
                                    <div className="relative">
                                        <select
                                            name="adSpend"
                                            value={form.adSpend}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-border text-sm text-slate-headline outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all appearance-none bg-white"
                                        >
                                            <option value="" disabled>Select ad spend range</option>
                                            {adSpendOptions.map((opt) => (
                                                <option key={opt} value={opt}>{opt}</option>
                                            ))}
                                        </select>
                                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary text-white py-4 rounded-xl font-bold text-sm hover:bg-primary-dark transition-all duration-200 hover:shadow-lg hover:shadow-blue-200 active:scale-95"
                                >
                                    Get My Growth Audit →
                                </button>

                                <p className="text-center text-xs text-slate-400">
                                    No spam. No commitments. Just honest growth advice.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
