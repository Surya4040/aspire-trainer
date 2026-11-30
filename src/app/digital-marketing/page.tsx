"use client";
import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FormErrorAlert } from '@/components/ui/FormErrorAlert';
import { submitInquiry } from '@/lib/submit-inquiry';

const services = [
    {
        title: "Search Engine Optimization (SEO)",
        scope: "Organic Search Visibility",
        badge: "Technical SEO",
        desc: "Structured on-page technical optimization, keyword research, meta tags, Core Web Vitals cleanup, and local SEO setup to strengthen search visibility.",
        features: [
            "Targeted keyword & competitor gap analysis",
            "Google Search Console & XML sitemap configuration",
            "Local & regional SEO alignment",
            "Core Web Vitals & mobile indexing fixes"
        ]
    },
    {
        title: "Google Ads Management (PPC)",
        scope: "Targeted Search Campaigns",
        badge: "Google Ads",
        desc: "Campaign setup and budget structuring across Google Search networks targeting prospective clients actively searching for your offerings.",
        features: [
            "Focused search ad copy & keyword hygiene",
            "Conversion tracking & inquiry attribution",
            "Budget & bid strategy adjustments",
            "Landing page conversion recommendations"
        ]
    },
    {
        title: "Meta (Instagram & Facebook) Ads",
        scope: "Social Audience Reach",
        badge: "Meta Ads",
        desc: "Campaign creation focused on regional awareness and direct lead capture with structured audience segmentation.",
        features: [
            "Regional demographic & interest targeting",
            "Structured visual copy and CTA testing",
            "Meta Pixel integration & custom events",
            "Lead form integration"
        ]
    },
    {
        title: "Performance Analytics & Reporting",
        scope: "Data Transparency",
        badge: "Analytics",
        desc: "Clear periodic tracking of search positions, impressions, and campaign inquiry metrics without confusing jargon.",
        features: [
            "Clear search ranking & impression summary",
            "Verified inquiry attribution review",
            "Ongoing strategy recommendations",
            "Direct point-of-contact coordination"
        ]
    }
];

export default function DigitalMarketingPage() {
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
            service: "Digital Marketing / SEO Inquiry",
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            url: formData.get('url'),
            objective: formData.get('objective'),
            _subject: "Digital Marketing / SEO Consultation - Aspire Info"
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
        <div className="bg-brand-950 text-white min-h-screen py-16 sm:py-24 relative overflow-hidden">
            {/* Ambient Background Orbs */}
            <div className="absolute top-1/4 -right-1/4 w-[700px] h-[700px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-accent-600/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded border border-white/10 bg-white/5 backdrop-blur-md text-white font-medium text-xs tracking-widest uppercase mb-6">
                        <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
                        Search Dominance &amp; Performance Advertising
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 uppercase">
                        DOMINATE SEARCH &amp; <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-accent-500">
                            DRIVE CLIENT REVENUE.
                        </span>
                    </h1>
                    <p className="text-lg text-slate-300/80 leading-relaxed font-light">
                        We build and manage technical SEO strategies and performance ad campaigns on Google and Meta platforms engineered to strengthen visibility and inquiries.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    {services.map((svc, i) => (
                        <div 
                            key={i} 
                            className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl hover:border-accent-500/50 hover:bg-brand-900 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-mono font-bold text-accent-400 uppercase tracking-wider block">
                                        {svc.scope}
                                    </span>
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 text-white rounded-md">
                                        {svc.badge}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-black text-white mb-3 tracking-tight">{svc.title}</h3>
                                <p className="text-slate-300/80 text-sm leading-relaxed mb-6 font-light">{svc.desc}</p>
                            </div>

                            <div className="space-y-2.5 border-t border-white/10 pt-5">
                                {svc.features.map((f, fi) => (
                                    <div key={fi} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                                        <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                                        <span>{f}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Growth Consultation Form */}
                <div className="max-w-4xl mx-auto bg-brand-900/90 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
                    <div className="text-center max-w-xl mx-auto mb-10">
                        <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent-400 mb-2 block">
                            Free Assessment
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                            Request a Growth Consultation
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 font-light mt-2">
                            Share your website and growth targets for an actionable audit of your organic search positions and ad opportunities.
                        </p>
                    </div>

                    {submitError && (
                        <div className="mb-6">
                            <FormErrorAlert error={submitError} channel="general" />
                        </div>
                    )}

                    {submitted ? (
                        <div className="bg-brand-950 border border-accent-500/40 rounded-xl p-8 text-center">
                            <div className="w-12 h-12 bg-accent-500/20 text-accent-400 rounded-full flex items-center justify-center mx-auto mb-3">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1">Consultation Request Received</h3>
                            <p className="text-sm text-slate-300 font-light">
                                Thank you for submitting. Our marketing strategists will analyze your domain and contact you shortly.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Your Name / Brand *
                                    </label>
                                    <input 
                                        required 
                                        name="name" 
                                        type="text" 
                                        placeholder="e.g. Anand / Brand Co"
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500 transition-colors" 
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
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500 transition-colors" 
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
                                        placeholder="you@company.com"
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500 transition-colors" 
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                        Current Website URL
                                    </label>
                                    <input 
                                        name="url" 
                                        type="text" 
                                        placeholder="https://yourwebsite.com"
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500 transition-colors" 
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                                    Primary Growth Objective
                                </label>
                                <textarea 
                                    name="objective" 
                                    rows={4} 
                                    placeholder="e.g. Want to rank #1 on Google for our services, run targeted Meta ads, or reduce cost per qualified lead..."
                                    className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500 transition-colors" 
                                />
                            </div>

                            <Button 
                                type="submit" 
                                disabled={submitting} 
                                variant="secondary"
                                className="w-full py-4 text-xs uppercase tracking-wider"
                            >
                                {submitting ? "Submitting Request..." : "Request Growth Consultation &rarr;"}
                            </Button>
                        </form>
                    )}
                </div>

            </div>
        </div>
    );
}
