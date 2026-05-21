import { useState, useEffect } from "react";
import Head from "next/head";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Resume from "../components/Resume";
import Footer from "../components/Footer";

const SEO = {
  title:
    "Vamshi Dussa — Frontend React Developer | Hyderabad | Immediate Joiner",
  description:
    "Frontend React Developer with 2.6 years of experience building scalable, production-grade React apps for Swiss banking systems. Skilled in React.js, Redux, TypeScript, Formik, REST APIs. Open to new opportunities in Hyderabad, India.",
  url: "https://vamshi-portfolio-gumk.vercel.app/", // ← change to your actual domain once deployed
  image: "https://vamshi-portfolio-gumk.vercel.app/profile.jpg", // ← same
  keywords:
    "Vamshi Dussa, Frontend Developer, React Developer, React.js, Redux, TypeScript, JavaScript, Hyderabad, Infosys, Banking UI, Formik, Yup, Tailwind CSS, Frontend Engineer India",
};

export default function Home() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("light", !dark);
  }, [dark]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Vamshi Dussa",
    jobTitle: "Frontend React Developer",
    url: SEO.url,
    email: "vamshidussa.it@gmail.com",
    telephone: "+918247240821",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/in/vamshi-dussa-30699a3b2/",
      "https://github.com/vamshidussait-source",
    ],
    knowsAbout: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "Redux",
      "Formik",
      "Tailwind CSS",
      "REST APIs",
      "Frontend Development",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "JB Institute of Technology",
    },
    worksFor: {
      "@type": "Organization",
      name: "Infosys",
    },
  };

  return (
    <>
      <Head>
        {/* ── Primary ── */}
        <title>{SEO.title}</title>
        <meta name="description" content={SEO.description} />
        <meta name="keywords" content={SEO.keywords} />
        <meta name="author" content="Vamshi Dussa" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={SEO.url} />

        {/* ── Open Graph (Facebook / LinkedIn previews) ── */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SEO.url} />
        <meta property="og:title" content={SEO.title} />
        <meta property="og:description" content={SEO.description} />
        <meta property="og:image" content={SEO.image} />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Vamshi Dussa Portfolio" />

        {/* ── Twitter Card ── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SEO.title} />
        <meta name="twitter:description" content={SEO.description} />
        <meta name="twitter:image" content={SEO.image} />

        {/* ── Structured Data (JSON-LD) ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* ── Favicon & Viewport ── */}
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0a0a0f" />
      </Head>

      <Nav dark={dark} setDark={setDark} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
      <Resume />
      <Footer />
    </>
  );
}
