export default function FeatureCard({ icon, title, description }) {
    return (
        <div className="card group cursor-default">
            <div className="icon-wrap mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {icon}
            </div>
            <h3 className="text-slate-headline font-bold text-lg mb-2">{title}</h3>
            <p className="text-slate-body text-sm leading-relaxed">{description}</p>
        </div>
    );
}
