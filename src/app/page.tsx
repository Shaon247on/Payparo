import { Separator } from '@/components/elements/Separator';
import Footer from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import AdvancedFeatures from '@/components/sections/AdvancedFeatures';
import FAQSection from '@/components/sections/FAQSection';
import { HeroSection } from '@/components/sections/HeroSection';
import HowItWorks from '@/components/sections/HowItWorks';
import SecureEscrowCTA from '@/components/sections/SecureEscrowCTA';
import TrustedBy from '@/components/sections/TrustedBy';
import WhyChooseUs from '@/components/sections/WhyChooseUs';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D09]">
      <Navbar />
      <HeroSection />
      <Separator />
      <TrustedBy/>
      <Separator />
      <HowItWorks/>
      <Separator />
      <section id="advanced-features">
        <AdvancedFeatures/>
      </section>
      <Separator className='mb-10'/>
      <section id="faq-section">
        <FAQSection/>
      </section>
      <Separator className='mt-10' />
      <section id="why-choose-us">
        <WhyChooseUs/>
      </section>
      <Separator className='mb-10'/>
      <SecureEscrowCTA/>
      <Footer/>
      {/* Add more sections below as needed */}
    </main>
  );
}