"use client";
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import {
    CheckCircle2,
    Send,
    MessageCircle,
    Users,
    Code2,
    Cpu,
    Terminal,
    Globe
} from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '@/lib/constants';
import { FormErrorAlert } from '@/components/ui/FormErrorAlert';
import { submitInquiry } from '@/lib/submit-inquiry';

const trainerSpecializations = [
    {
        title: "Java Full Stack Trainers",
        icon: Code2,
        items: ["Core Java & OOP", "JDBC & MySQL", "Spring Boot & REST APIs", "React or Angular Integration"]
    },
    {
        title: "Python, MERN & Web Trainers",
        icon: Globe,
        items: ["Python Programming & Django / FastAPI", "MERN Stack (MongoDB, Express, React, Node)", "MEAN Stack (Angular, Node, TypeScript)", "HTML5, CSS3 & Responsive Web Development"]
    },
    {
        title: "AI & Generative AI Trainers",
        icon: Cpu,
        items: ["Artificial Intelligence Fundamentals", "Machine Learning Introduction", "Generative AI & Large Language Models (LLMs)", "Prompt Engineering & AI Productivity Tools"]
    },
    {
        title: "Software Testing & Automation Trainers",
        icon: Terminal,
        items: ["Selenium WebDriver with Java / Python", "Playwright & TypeScript Automation", "API Testing (Postman, RestAssured)", "QA Frameworks & Test Engineering"]
    }
];

const serviceHighlights = [
    "Technical trainer sourcing and deployment",
    "Subject-specific trainer matching",
    "Java Full Stack, Python & Web Development trainers",
    "MERN and MEAN Stack trainers",
    "AI and Generative AI trainers",
    "Software Testing and Automation trainers",
    "Short-term workshops and long-term training engagements",
    "Online live remote and offline in-person trainer services"
];

export default function TrainerServicesPage() {
    const [tab, setTab] = useState<'hire' | 'apply'>('hire');
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        setSubmitError(null);
        const form = e.currentTarget;
        const formData = new FormData(form);

        const result = await submitInquiry(
            tab === 'hire'
                ? {
                      type: "Technical Trainer Requirement",
                      organization: formData.get('organization'),
                      contactPerson: formData.get('contactPerson'),
                      designation: formData.get('designation'),
                      email: formData.get('email'),
                      phone: formData.get('phone'),
                      requiredTechnology: formData.get('requiredTechnology'),
                      trainingDuration: formData.get('trainingDuration'),
                      trainerRequirement: formData.get('trainerRequirement'),
                      deliveryMode: formData.get('deliveryMode'),
                      additionalDetails: formData.get('additionalDetails'),
                      _subject: `Trainer Requirement: ${formData.get('organization')} - Aspire Info`,
                  }
                : {
                      type: "Technical Instructor Application",
                      name: formData.get('name'),
                      email: formData.get('email'),
                      phone: formData.get('phone'),
                      organization: formData.get('organization'),
                      domain: formData.get('domain'),
                      mode: formData.get('mode'),
                      details: formData.get('details'),
                      _subject: `Trainer Application: ${formData.get('name')} - Aspire Info`,
                  }
        );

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
            <div className="absolute top-1/4 -right-1/4 w-[700px] h-[700px] bg-teal-500/15 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-400/30 bg-teal-500/10 backdrop-blur-md text-teal-300 font-semibold text-xs tracking-widest uppercase mb-6">
                        <Users className="w-4 h-4" />
                        Institutional &amp; Corporate Trainer Deployment
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 uppercase">
                        Technical Trainer <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                            Services
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300/85 leading-relaxed font-light mb-8">
                        Aspire Info supports colleges, educational institutions, training institutes, and corporate organizations by providing subject-specific technical trainers based on your exact curriculum and schedule requirements.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="#trainer-form">
                            <Button variant="secondary" className="px-7 py-3.5 text-xs uppercase tracking-wider">
                                Request a Technical Trainer &rarr;
                            </Button>
                        </a>
                        <a
                            href={getWhatsAppUrl("trainer-services")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp Trainer Enquiry
                        </a>
                    </div>
                </div>

                {/* Tab Switcher */}
                <div className="flex justify-center mb-12">
                    <div className="bg-brand-900 border border-white/10 p-1.5 rounded-xl inline-flex gap-2">
                        <button
                            onClick={() => { setTab('hire'); setSubmitted(false); }}
                            className={`px-6 py-3 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                                tab === 'hire'
                                    ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/30'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            Request a Technical Trainer
                        </button>
                        <button
                            onClick={() => { setTab('apply'); setSubmitted(false); }}
                            className={`px-6 py-3 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
                                tab === 'apply'
                                    ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-lg shadow-accent-500/30'
                                    : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            Join as Technical Trainer
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
                    {/* Left: Capabilities Overview */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl">
                            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-tight">
                                {tab === 'hire' ? 'What Aspire Info Provides' : 'Collaborate with Aspire Info'}
                            </h2>
                            <p className="text-sm text-slate-300 leading-relaxed mb-6 font-light">
                                {tab === 'hire'
                                    ? 'We match colleges, training centers, and corporate L&D teams with practicing technology trainers tailored to your domain, batch level, and schedule.'
                                    : 'If you are an experienced technical trainer or industry practitioner skilled in live coding workshops, share your profile for upcoming college and corporate engagements.'}
                            </p>

                            <div className="space-y-3">
                                {serviceHighlights.map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Trainer Requirement Form */}
                    <div id="trainer-form" className="lg:col-span-7 bg-brand-900/90 border border-white/10 rounded-2xl p-8 sm:p-10 shadow-2xl backdrop-blur-md">
                        <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">
                            {tab === 'hire' ? 'Trainer Requirement Enquiry' : 'Instructor Application Form'}
                        </h2>
                        <p className="text-xs text-slate-400 mb-8 font-light">
                            {tab === 'hire'
                                ? 'Provide your organization and technology requirements to request suitable technical trainer profiles.'
                                : 'Share your primary stacks, teaching experience, and availability.'}
                        </p>

                        {submitError && (
                            <div className="mb-6">
                                <FormErrorAlert error={submitError} channel="trainer-services" />
                            </div>
                        )}

                        {submitted ? (
                            <div className="bg-brand-950 border border-teal-400/40 rounded-xl p-8 text-center">
                                <div className="w-14 h-14 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-400/40">
                                    <CheckCircle2 className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Requirement Submitted</h3>
                                <p className="text-sm text-slate-300 font-light mb-6">
                                    Thank you. Our team will review your trainer requirements and contact you shortly.
                                </p>
                                <Button variant="outline" onClick={() => setSubmitted(false)} className="px-6 py-2.5 text-xs uppercase tracking-wider">
                                    Submit Another Request
                                </Button>
                            </div>
                        ) : tab === 'hire' ? (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="organization" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Organization Name *
                                        </label>
                                        <input
                                            id="organization"
                                            required
                                            name="organization"
                                            type="text"
                                            placeholder="College / Institute / Company"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="contactPerson" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Contact Person *
                                        </label>
                                        <input
                                            id="contactPerson"
                                            required
                                            name="contactPerson"
                                            type="text"
                                            placeholder="e.g. Ramesh Kumar"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="designation" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Designation *
                                        </label>
                                        <input
                                            id="designation"
                                            required
                                            name="designation"
                                            type="text"
                                            placeholder="e.g. HOD / HR Manager / L&D Lead"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Email *
                                        </label>
                                        <input
                                            id="email"
                                            required
                                            name="email"
                                            type="email"
                                            placeholder="contact@organization.com"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="phone" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Phone *
                                        </label>
                                        <input
                                            id="phone"
                                            required
                                            name="phone"
                                            type="tel"
                                            placeholder="+91 98765 43210"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="requiredTechnology" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Required Technology *
                                        </label>
                                        <select
                                            id="requiredTechnology"
                                            required
                                            name="requiredTechnology"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        >
                                            <option value="Java Full Stack">Java Full Stack</option>
                                            <option value="Python / Python Full Stack">Python / Python Full Stack</option>
                                            <option value="Web Development (HTML, CSS, JS, React)">Web Development (HTML, CSS, JS, React)</option>
                                            <option value="MERN Stack">MERN Stack</option>
                                            <option value="MEAN Stack">MEAN Stack</option>
                                            <option value="Artificial Intelligence & Machine Learning">Artificial Intelligence &amp; Machine Learning</option>
                                            <option value="Generative AI & LLMs">Generative AI &amp; LLMs</option>
                                            <option value="Software Testing & Automation">Software Testing &amp; Automation</option>
                                            <option value="Multiple / Custom Technology Stack">Multiple / Custom Technology Stack</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                    <div>
                                        <label htmlFor="trainingDuration" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Training Duration *
                                        </label>
                                        <input
                                            id="trainingDuration"
                                            required
                                            name="trainingDuration"
                                            type="text"
                                            placeholder="e.g. 5 Days / 40 Hours / 1 Semester"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="trainerRequirement" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Trainer Requirement *
                                        </label>
                                        <select
                                            id="trainerRequirement"
                                            required
                                            name="trainerRequirement"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        >
                                            <option value="Single Trainer (Short-Term)">Single Trainer (Short-Term)</option>
                                            <option value="Multiple Trainers / Batch Panel">Multiple Trainers / Batch Panel</option>
                                            <option value="Long-Term Engagement">Long-Term Engagement</option>
                                            <option value="Part-Time / Weekend Support">Part-Time / Weekend Support</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="deliveryMode" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                            Preferred Delivery Mode *
                                        </label>
                                        <select
                                            id="deliveryMode"
                                            required
                                            name="deliveryMode"
                                            className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                        >
                                            <option value="Offline (On-Site / Campus)">Offline (On-Site / Campus)</option>
                                            <option value="Online Live Instructor">Online Live Instructor</option>
                                            <option value="Hybrid">Hybrid</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="additionalDetails" className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">
                                        Additional Details
                                    </label>
                                    <textarea
                                        id="additionalDetails"
                                        name="additionalDetails"
                                        rows={4}
                                        placeholder="Describe batch size, participant background, tentative dates, location, or specific syllabus requirements..."
                                        className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                    />
                                </div>

                                <div className="flex flex-col sm:flex-row gap-3">
                                    <Button
                                        type="submit"
                                        disabled={submitting}
                                        variant="secondary"
                                        className="flex-1 py-4 uppercase tracking-widest text-xs sm:text-sm"
                                    >
                                        <Send className="w-4 h-4 mr-2" />
                                        {submitting ? "Submitting..." : "Request a Technical Trainer"}
                                    </Button>
                                    <a
                                        href={getWhatsAppUrl("trainer-services")}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                        WhatsApp
                                    </a>
                                </div>
                                <p className="text-[11px] text-slate-400 text-center font-light">
                                    Direct Email: {CONTACT_INFO.email} • Phone: {CONTACT_INFO.phoneDisplay}
                                </p>
                            </form>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">Full Name *</label>
                                        <input required name="name" type="text" placeholder="Your Full Name" className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">Phone / WhatsApp *</label>
                                        <input required name="phone" type="tel" placeholder="+91 98765 43210" className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">Email *</label>
                                        <input required name="email" type="email" placeholder="you@domain.com" className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">Current Role / Expertise *</label>
                                        <input required name="organization" type="text" placeholder="e.g. Senior Java / AI Trainer" className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">Primary Technology Domain *</label>
                                        <select name="domain" required className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors">
                                            <option value="Java Full Stack">Java Full Stack</option>
                                            <option value="Python / Django / FastAPI">Python / Django / FastAPI</option>
                                            <option value="MERN / MEAN / Web Development">MERN / MEAN / Web Development</option>
                                            <option value="AI & Generative AI">AI &amp; Generative AI</option>
                                            <option value="Software Testing & Automation">Software Testing &amp; Automation</option>
                                            <option value="Cloud / DevOps / Data Science">Cloud / DevOps / Data Science</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">Preferred Delivery Mode *</label>
                                        <select name="mode" required className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors">
                                            <option value="On-Campus (Offline)">On-Campus (Offline)</option>
                                            <option value="Online Live">Online Live</option>
                                            <option value="Both Online & Offline">Both Online &amp; Offline</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider mb-2">Experience &amp; Profile Summary *</label>
                                    <textarea
                                        required
                                        name="details"
                                        rows={4}
                                        placeholder="Share your training background, core technologies taught, location, and availability..."
                                        className="w-full bg-brand-950 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 transition-colors"
                                    />
                                </div>

                                <Button type="submit" disabled={submitting} variant="secondary" className="w-full py-4 uppercase tracking-widest text-sm">
                                    <Send className="w-4 h-4 mr-2" />
                                    {submitting ? "Submitting..." : "Submit Trainer Profile"}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>

                {/* Specialization Roster */}
                <div className="border-t border-white/10 pt-16">
                    <div className="max-w-2xl mb-10">
                        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase mb-2">
                            Trainer Technology Tracks Supported
                        </h3>
                        <p className="text-sm text-slate-400 font-light">
                            Request short-term workshop mentors or long-term batch trainers across core programming, full-stack web engineering, AI, and testing domains.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {trainerSpecializations.map((group, idx) => {
                            const Icon = group.icon;
                            return (
                                <div key={idx} className="p-6 rounded-xl border border-white/10 bg-brand-900/60 hover:border-teal-400/40 transition-colors">
                                    <Icon className="w-6 h-6 text-teal-400 mb-3" />
                                    <h4 className="text-base font-bold text-white mb-3">{group.title}</h4>
                                    <ul className="space-y-2 text-xs text-slate-300">
                                        {group.items.map((item, i) => (
                                            <li key={i} className="flex items-start gap-1.5">
                                                <span className="text-teal-400 font-bold">•</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
