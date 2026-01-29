import Navbar from "@/components/landing/Navbar/Navbar";
import Hero from "@/components/landing/Hero/Hero";
import WhyChooseUs from "@/components/landing/WhyChooseUs/WhyChooseUs";
import HowItWorks from "@/components/landing/HowItWorks/HowItWorks";
import PopularServices from "@/components/landing/PopularServices/PopularServices";
import Testimonials from "@/components/landing/Testimonials/Testimonials";
import LatestBlog from "@/components/landing/LatestBlog/LatestBlog";
import Footer from "@/components/landing/Footer/Footer";




export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Why choose us */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <WhyChooseUs />
      </section>

      {/* How it works */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <HowItWorks />
        </div>
      </section>

      {/* Popular services */}
      <section className="mx-auto max-w-6xl px-6 py-24" id="services">
        <PopularServices />
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Testimonials />
        </div>
      </section>

      {/* Blog */}
      <section className="mx-auto max-w-6xl px-6 py-24" id="blog">
        <LatestBlog />
      </section>

      <Footer />
    </div>
  );
}
