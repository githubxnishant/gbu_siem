import banner from "/GBU_BANNER.png";
import LandingFooter from "../../components/home/landing-footer";
import LandingNavbar from "../../components/home/landing-nav";
import About from "../../components/home/about";

const LandingPage = () => {
    return (
        <>
            <LandingNavbar />
            <section id="home" className="relative w-full bg-cover bg-center" style={{ backgroundImage: `url(${banner})` }}>
                <div className="absolute inset-0 bg-black/55"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                <div className="relative mx-auto max-w-5xl px-6 py-32 text-center text-white md:py-40">
                    <h1 className="mb-6 text-4xl font-bold animate-fade-in-up md:text-5xl">
                        Welcome to SIEM
                    </h1>
                    <p className="mb-6 text-lg font-semibold animate-fade-in-up md:text-2xl" style={{ animationDelay: "0.2s" }}>
                        Student Identity & Email Management Portal
                    </p>
                    <p className="mx-auto max-w-3xl text-sm leading-relaxed opacity-90 animate-fade-in-up md:text-base" style={{ animationDelay: "0.4s" }}>
                        A centralized platform designed to simplify student identity
                        registration and institutional email management at Gautam Buddha
                        University.
                    </p>
                </div>
            </section>
            <About />
            <LandingFooter />
        </>
    );
};

export default LandingPage;