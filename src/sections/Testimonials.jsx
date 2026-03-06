import TestimonialCard from '../components/TestimonialCard';

const testimonials = [
    {
        quote:
            'GrowthEngine completely changed our trajectory. We went from barely breaking even on ads to achieving a consistent 7x ROAS in less than 90 days.',
        name: 'Aryan Sharma',
        role: 'Founder, SoulFit',
        initials: 'AS',
        bgColor: '#2563EB',
    },
    {
        quote:
            "Their data-driven approach is unlike anything we'd experienced with previous agencies. They found revenue opportunities we didn't even know existed.",
        name: 'Priya Kapur',
        role: 'CMO, Luxe Decor',
        initials: 'PK',
        bgColor: '#7C3AED',
    },
    {
        quote:
            "The UGC creative pipeline they built for us is exceptional. Our click-through rates doubled in the first month and ROAS has been climbing ever since.",
        name: 'Vikram S.',
        role: 'Founder, Brew & Blend',
        initials: 'VS',
        bgColor: '#059669',
    },
];

export default function Testimonials() {
    return (
        <section className="py-20 md:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="section-label">Client Stories</p>
                    <h2 className="section-heading mb-4">What Founders Say</h2>
                    <p className="section-subtext">
                        Don't take our word for it. Here's what brand founders actually think.
                    </p>
                </div>

                {/* Testimonials grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t) => (
                        <TestimonialCard key={t.name} {...t} />
                    ))}
                </div>
            </div>
        </section>
    );
}
