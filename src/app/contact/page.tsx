"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2, Globe, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormErrorAlert } from "@/components/ui/FormErrorAlert";
import { CONTACT_INFO, getWhatsAppUrl } from "@/lib/constants";
import { submitInquiry } from "@/lib/submit-inquiry";

export default function ContactPage() {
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
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            service: formData.get('service'),
            organization: formData.get('organization'),
            message: formData.get('message'),
            _subject: `New Inquiry (${formData.get('service')}) - Aspire Info`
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
                        Direct Communication
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 uppercase">
                        CONNECT WITH <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                            ASPIRE INFO.
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300/85 leading-relaxed font-light">
                        Partner with us for college technical training, request subject-specific technical trainers, discuss custom application development, or enquire about online IT courses.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Left Column: Enquiry Form */}
                    <div className="lg:col-span-7 bg-brand-900/90 border border-white/10 rounded-2xl p-8 sm:p-10 shadow-2xl backdrop-blur-md">
                        <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2 block">
                            Direct Inquiry
                        </span>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">
                            Send Us a Message
                        </h2>
                        <p className="text-xs text-slate-400 mb-6 font-light">
                            All fields marked with an asterisk (*) are required.
                        </p>

                        {submitError && (
                            <div className="mb-5">
                                <FormErrorAlert error={submitError} />
                            </div>
                        )}

                        {submitted ? (
                            <div className="bg-brand-950 border border-teal-400/40 rounded-xl p-8 text-center">
                                <div className="w-12 h-12 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <CheckCircle2 className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-1">Message Received</h3>
                                <p className="text-sm text-slate-300 font-light mb-5">
                                    Thank you for contacting Aspire Info. Our team will review your inquiry and get back to you promptly.
                                </p>
                                <Button variant="outline" onClick={() => setSubmitted(false)} className="px-6 py-2 text-xs uppercase">
                                    Send Another Message
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Your Name *
                                        </label>
                                        <input
                                            id="name"
                                            required
                                            name="name"
                                            type="text"
                                            placeholder="e.g. Ramesh Kumar"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Phone / WhatsApp *
                                        </label>
                                        <input
                                            id="phone"
                                            required
                                            name="phone"
                                            type="tel"
                                            placeholder="+91 98765 43210"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="email" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            id="email"
                                            required
                                            name="email"
                                            type="email"
                                            placeholder="name@institution.edu.in"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="organization" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            College / Organization
                                        </label>
                                        <input
                                            id="organization"
                                            name="organization"
                                            type="text"
                                            placeholder="College, Institute or Company Name"
                                            className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="service" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                        Area of Interest *
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        required
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                    >
                                        <option value="College-Based Technical Training & Workshops">College-Based Technical Training &amp; Workshops</option>
                                        <option value="Technical Trainer Providing Services">Technical Trainer Providing Services</option>
                                        <option value="Application & Website Development">Application &amp; Website Development</option>
                                        <option value="Online Technical Courses">Online Technical Courses</option>
                                        <option value="Digital Marketing & SEO (Secondary)">Digital Marketing &amp; SEO</option>
                                        <option value="General Institutional Partnership">General Institutional Partnership</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                        Requirement Details *
                                    </label>
                                    <textarea
                                        id="message"
                                        required
                                        name="message"
                                        rows={4}
                                        placeholder="Describe your college training program, trainer requirements, web application scope, or course interest..."
                                        className="w-full bg-brand-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 transition-colors"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={submitting}
                                    variant="secondary"
                                    className="w-full py-4 text-xs uppercase tracking-wider"
                                >
                                    {submitting ? "Sending Inquiry..." : "Submit Inquiry &rarr;"}
                                </Button>
                            </form>
                        )}
                    </div>

                    {/* Right Column: Contact Details & WhatsApp Prefilled Links */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl">
                            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2 block">
                                Quick Reach
                            </span>
                            <h3 className="text-xl font-black text-white uppercase tracking-tight mb-6">
                                Direct Contact Details
                            </h3>

                            <div className="space-y-5">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-mono uppercase text-slate-400">Email</div>
                                        <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm font-semibold text-white hover:text-teal-300 transition-colors block">
                                            {CONTACT_INFO.email}
                                        </a>
                                        <a href={`mailto:${CONTACT_INFO.secondaryEmail}`} className="text-sm font-semibold text-slate-200 hover:text-teal-300 transition-colors block mt-0.5">
                                            {CONTACT_INFO.secondaryEmail}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-mono uppercase text-slate-400">Phone</div>
                                        <a href={CONTACT_INFO.phoneHref} className="text-sm font-semibold text-white hover:text-teal-300 transition-colors">
                                            {CONTACT_INFO.phoneDisplay}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                                        <Globe className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-mono uppercase text-slate-400">Website</div>
                                        <a href={CONTACT_INFO.domain} className="text-sm font-semibold text-white hover:text-teal-300 transition-colors">
                                            {CONTACT_INFO.domain}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-mono uppercase text-slate-400">Location</div>
                                        <a
                                            href={CONTACT_INFO.locationUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-slate-300 hover:text-teal-300 font-light block transition-colors"
                                        >
                                            {CONTACT_INFO.locationLabel} (View Google Maps Location)
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Service-Specific WhatsApp Direct Links */}
                        <div className="bg-gradient-to-b from-brand-900 to-brand-950 border border-white/10 rounded-2xl p-8 shadow-xl space-y-3">
                            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 block">
                                Instant Messaging
                            </span>
                            <h4 className="text-base font-bold text-white mb-3">
                                WhatsApp Service Enquiries
                            </h4>

                            <a
                                href={getWhatsAppUrl("college-training")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-teal-600/20 border border-teal-400/40 text-teal-200 hover:bg-teal-600 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                            >
                                <span>College Training Enquiry</span>
                                <MessageCircle className="w-4 h-4 shrink-0" />
                            </a>

                            <a
                                href={getWhatsAppUrl("trainer-services")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-slate-200 hover:border-teal-400/40 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                            >
                                <span>Trainer Requirement Enquiry</span>
                                <MessageCircle className="w-4 h-4 shrink-0 text-teal-400" />
                            </a>

                            <a
                                href={getWhatsAppUrl("app-development")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-slate-200 hover:border-teal-400/40 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                            >
                                <span>App Development Enquiry</span>
                                <MessageCircle className="w-4 h-4 shrink-0 text-teal-400" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
