"use client";
import { useState } from 'react';
import {
    Globe,
    CheckCircle2,
    Send,
    MessageCircle,
    Layers,
    Code2,
    Building2,
    ShoppingBag
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CONTACT_INFO, getWhatsAppUrl } from '@/lib/constants';
import { FormErrorAlert } from '@/components/ui/FormErrorAlert';
import { submitInquiry } from '@/lib/submit-inquiry';

const services = [
    {
        icon: Globe,
        title: "Website Creation & Development",
        desc: "Custom, mobile-responsive websites engineered with clean architecture for institutional authority and clear visitor communication.",
        features: ["Responsive across mobile, tablet and desktop", "Fast-loading semantic web markup", "Structured enquiry and contact funnels"],
        badge: "Next.js & React"
    },
    {
        icon: Building2,
        title: "College & Institutional Websites",
        desc: "Modern academic portals for engineering, arts & science colleges showcasing departments, workshops, notices, and admissions.",
        features: ["Accessible department & faculty directories", "Easy content updates & event notices", "Admission & collaboration enquiry forms"],
        badge: "Institutional"
    },
    {
        icon: Layers,
        title: "Web Application Development",
        desc: "Custom web portals, interactive dashboards, and cloud applications designed around institutional or business workflows.",
        features: ["Role-based login and dashboard workflows", "RESTful APIs & relational/NoSQL databases", "Clean, maintainable full-stack codebase"],
        badge: "Full Stack"
    },
    {
        icon: Code2,
        title: "Custom Software & Business Apps",
        desc: "Tailored internal tools and workflow automation software simplifying repetitive administrative or operational steps.",
        features: ["Custom student, batch, or inventory tracking", "Automated reporting & digital form workflows", "Third-party service integrations"],
        badge: "Custom Software"
    },
    {
        icon: ShoppingBag,
        title: "E-Commerce Applications",
        desc: "Turnkey online storefronts featuring clear product catalogs, cart flows, order tracking, and online payment integration.",
        features: ["Razorpay / Stripe payment gateway integration", "Order management dashboard", "Mobile-friendly checkout workflows"],
        badge: "Commerce"
    }
];

const packages = [
    {
        name: "Institutional / Business Web",
        badge: "Starter",
        scope: "Ideal for Departments, Consultancies & Local Businesses",
        features: [
            "Clean Multi-Page Responsive Website",
            "Modern Next.js & Tailwind CSS Stack",
            "Contact Form & Prefilled WhatsApp Links",
            "Google Search Console & Sitemap Setup",
            "Post-Launch Technical Support"
        ],
        highlight: false
    },
    {
        name: "Growth Web Platform",
        badge: "Recommended",
        scope: "Ideal for Colleges, Educational Groups & Growing Companies",
        features: [
            "Multi-Section Institutional or Service Portal",
            "Custom UI/UX Layout & Structured Routing",
            "Dedicated Enquiry Forms & Dynamic Content",
            "Technical On-Page SEO & Schema Setup",
            "Fast Mobile-First Performance Architecture",
            "Deployment & Handover Guidance"
        ],
        highlight: true
    },
    {
        name: "Custom Application / Store",
        badge: "Custom Scope",
        scope: "Ideal for Full-Stack Apps & E-Commerce Portals",
        features: [
            "Tailored Web Application or E-Commerce Scope",
            "Secure Payment Gateway Integration",
            "Admin Dashboard & Role-Based Access",
            "Database Schema & API Integrations",
            "Clean Documentation & Source Handover",
            "Dedicated Post-Launch Engineering Support"
        ],
        highlight: false
    }
];

export default function ApplicationDevelopmentPage() {
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        setSubmitError(null);
        const form = e.currentTarget;
        const formData = new FormData(form);

        const result = await submitInquiry({
            type: "Application Development Enquiry",
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            projectType: formData.get('projectType'),
            details: formData.get('details'),
            _subject: `App Development Enquiry: ${formData.get('projectType')} - Aspire Info`
        });

        setSubmitting(false);
        if (result.ok) {
            setSubmitted(true);
            form.reset();
        } else {
            setSubmitError(result.error || "Unable to deliver email automatically.");
        }
    };

    return (
        <div className="bg-brand-950 text-white min-h-screen py-24 sm:py-28 relative overflow-hidden">
            {/* Ambient Background Orbs */}
            <div className="absolute top-1/4 -right-1/4 w-[700px] h-[700px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-teal-500/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-400/30 bg-teal-500/10 backdrop-blur-md text-teal-300 font-semibold text-xs tracking-widest uppercase mb-6">
                        <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                        Software &amp; Web Engineering
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 uppercase">
                        Application Development <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                            Services
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300/85 leading-relaxed font-light mb-8">
                        Aspire Info develops modern websites and web applications to support educational institutions, startups and businesses.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="#quote-form">
                            <Button variant="secondary" className="px-7 py-3.5 text-xs uppercase tracking-wider">
                                Discuss Your Project &rarr;
                            </Button>
                        </a>
                        <a
                            href={getWhatsAppUrl("app-development")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp Project Enquiry
                        </a>
                    </div>
                </div>

                {/* Offerings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-24">
                    {services.map((svc, i) => {
                        const Icon = svc.icon;
                        return (
                            <div
                                key={i}
                                className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl hover:border-teal-400/50 hover:bg-brand-900 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 flex items-center justify-center">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 text-teal-300 rounded-md">
                                            {svc.badge}
                                        </span>
                                    </div>
                                    <h2 className="text-xl font-bold text-white mb-3">{svc.title}</h2>
                                    <p className="text-slate-300/80 text-sm leading-relaxed mb-6 font-light">{svc.desc}</p>
                                </div>

                                <div className="space-y-2.5 border-t border-white/10 pt-5">
                                    {svc.features.map((f, fi) => (
                                        <div key={fi} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                                            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                            <span>{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Packages Section */}
                <div className="mb-24">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2 block">
                            Engagement Tiers
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                            Transparent Scopes. Reliable Delivery.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                        {packages.map((pkg, i) => (
                            <div
                                key={i}
                                className={`rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden backdrop-blur-md ${
                                    pkg.highlight
                                        ? 'bg-gradient-to-b from-brand-900 to-brand-950 border-2 border-teal-400 shadow-2xl shadow-teal-500/15 lg:-translate-y-2'
                                        : 'bg-brand-900/80 border border-white/10 shadow-xl'
                                }`}
                            >
                                {pkg.highlight && (
                                    <div className="absolute top-0 right-0 bg-teal-500 text-slate-950 text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-bl-xl shadow-md">
                                        {pkg.badge}
                                    </div>
                                )}
                                <div>
                                    <h3 className="text-2xl font-black text-white mb-1">{pkg.name}</h3>
                                    <p className="text-xs text-slate-400 mb-6 font-light">{pkg.scope}</p>

                                    <div className="space-y-3 mb-8">
                                        {pkg.features.map((feat, fi) => (
                                            <div key={fi} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                                                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                                                <span>{feat}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <a href="#quote-form" className="w-full">
                                    <Button
                                        variant={pkg.highlight ? "secondary" : "outline"}
                                        className={`w-full py-3.5 text-xs uppercase tracking-wider ${
                                            !pkg.highlight ? 'bg-white/5 border-white/10 hover:bg-white/10' : ''
                                        }`}
                                    >
                                        Discuss Your Project &rarr;
                                    </Button>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Project Inquiry Form */}
                <div id="quote-form" className="max-w-4xl mx-auto bg-brand-900/90 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
                    <div className="text-center max-w-xl mx-auto mb-10">
                        <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2 block">
                            Project Consultation
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                            Discuss Your Project
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 font-light mt-2">
                            Share your website or software goals and our team will prepare a structured scope proposal.
                        </p>
                    </div>

                    {submitError && (
                        <div className="mb-6">
                            <FormErrorAlert error={submitError} channel="app-development" />
                        </div>
                    )}

                    {submitted ? (
                        <div className="bg-brand-950 border border-teal-400/40 rounded-xl p-8 text-center">
                            <div className="w-12 h-12 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto mb-3">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1">Project Enquiry Received</h3>
                            <p className="text-sm text-slate-300 font-light mb-5">
                                Thank you for reaching out. We will review your requirements and get back to you promptly.
                            </p>
                            <Button variant="outline" onClick={() => setSubmitted(false)} className="px-6 py-2 text-xs uppercase">
                                Send Another Enquiry
                            </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Your Name / Institution / Company *
                                    </label>
                                    <input
                                        required
                                        name="name"
                                        type="text"
                                        placeholder="e.g. Ramesh / ABC College or Company"
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Phone / WhatsApp *
                                    </label>
                                    <input
                                        required
                                        name="phone"
                                        type="tel"
                                        placeholder="+91 98765 43210"
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        required
                                        name="email"
                                        type="email"
                                        placeholder="you@domain.com"
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Project Type *
                                    </label>
                                    <select
                                        name="projectType"
                                        required
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                    >
                                        <option value="College / Institutional Website">College / Institutional Website</option>
                                        <option value="Business / Corporate Website">Business / Corporate Website</option>
                                        <option value="Web Application Development">Web Application Development</option>
                                        <option value="Custom Software Development">Custom Software Development</option>
                                        <option value="E-Commerce Application">E-Commerce Application</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                    Project Scope &amp; Requirements *
                                </label>
                                <textarea
                                    required
                                    name="details"
                                    rows={4}
                                    placeholder="Describe website pages, software features, user roles, or timeline goals..."
                                    className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                />
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button
                                    type="submit"
                                    disabled={submitting}
                                    variant="secondary"
                                    className="flex-1 py-4 text-xs uppercase tracking-wider"
                                >
                                    <Send className="w-4 h-4 mr-2" />
                                    {submitting ? "Submitting..." : "Discuss Your Project"}
                                </Button>
                                <a
                                    href={getWhatsAppUrl("app-development")}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    WhatsApp Enquiry
                                </a>
                            </div>
                            <p className="text-[11px] text-slate-400 text-center font-light">
                                Direct Email: {CONTACT_INFO.email} • Phone: {CONTACT_INFO.phoneDisplay}
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
