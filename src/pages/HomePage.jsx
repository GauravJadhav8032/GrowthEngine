import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import LogoBar from '../sections/LogoBar';
import GrowthEcosystem from '../sections/GrowthEcosystem';
import UGCSection from '../sections/UGCSection';
import CaseStudies from '../sections/CaseStudies';
import Testimonials from '../sections/Testimonials';
import ContactSection from '../sections/ContactSection';
import Footer from '../components/Footer';

export default function HomePage() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <Hero />
                <LogoBar />
                <GrowthEcosystem />
                <UGCSection />
                <CaseStudies />
                <Testimonials />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}
