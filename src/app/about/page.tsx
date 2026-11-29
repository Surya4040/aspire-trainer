import { CheckCircle2, GraduationCap, Users, Globe, BookOpen, Building2, MessageCircle } from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/Button";
import type { Metadata } from "next";
import { getWhatsAppUrl } from "@/lib/constants";

export const metadata: Metadata = {
    title: "About Aspire Info | Institutional Technology Training Partner",
    description:
        "Learn about Aspire Info — partnering with engineering colleges, arts & science colleges, educational institutions, training institutes, and corporate organizations for technical training, trainer sourcing, application development, and online courses.",
    alternates: {
        canonical: "https://www.aspireinfoedu.in/about",
    },
    keywords: [
        "about aspire info",
        "college technical training partner",
        "technical training for engineering colleges",
        "technical trainer services",
        "application development services",
        "online technical courses"
    ],
    openGraph: {
        title: "About Aspire Info | Institutional Technology Training Partner",
        description:
            "Aspire Info partners with colleges and organizations for hands-on technical training, trainer providing services, web application development, and online courses.",
        url: "https://www.aspireinfoedu.in/about",
        siteName: "Aspire Info",
        locale: "en_IN",
        type: "website",
        images: [
            {
                url: "https://www.aspireinfoedu.in/icon-512x512.png",
                width: 512,
                height: 512,
                alt: "About Aspire Info",
            }
        ]
    }
};

const principles = [
    {
        title: "Practical Hands-On Training",
        desc: "Whether delivering a college coding workshop or engineering a web application, we emphasize live coding, working projects, and real implementation clarity."
    },
    {
        title: "Customized Institutional Collaboration",
        desc: "Syllabus scope, training hours (1-day workshops through semester modules), and online/offline delivery align directly with each institution's academic schedule."
    },
    {
        title: "Clear Communication & Accountability",
        desc: "Transparent project scoping, timely responses, and direct coordination with principals, HODs, Training & Placement Officers, and engineering leads."
    }
];

const targetPartners = [
    "Engineering Colleges",
    "Arts & Science Colleges",
    "Educational Institutions",
    "Training Institutes",
    "Corporate Organizations"
];

export default function AboutPage() {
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
                        About Aspire Info
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 uppercase">
                        Technology Training &amp; <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                            Institutional Partner.
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300/85 leading-relaxed font-light">
                        Aspire Info is a technology training and development initiative focused on college-based technical training, technical trainer providing services, application development, and online technical courses.
                    </p>
                </div>

                {/* Business Pillars & Principles */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
                    {/* Left: Four Focused Services in Priority Order */}
                    <div className="lg:col-span-7 bg-brand-900/80 border border-white/10 p-8 sm:p-10 rounded-2xl backdrop-blur-md shadow-2xl flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2 block">
                                Focus &amp; Capabilities
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-4">
                                Built for Educational Institutions &amp; Organizations
                            </h2>
                            <p className="text-slate-300 text-sm leading-relaxed mb-8 font-light">
                                We partner closely with college principals, HODs, Training &amp; Placement Officers, training centers, and organizations to bridge emerging technology skills through practical execution.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-950/70 border border-teal-400/30">
                                    <GraduationCap className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-bold text-white text-sm">1. College-Based Technical Training (Primary Focus)</div>
                                        <p className="text-slate-400 text-xs mt-0.5 font-light">Workshops, 30-hour &amp; 40-hour skill programs, semester-based training, project-based learning, AI &amp; Generative AI workshops, and FDPs.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-950/60 border border-white/10">
                                    <Users className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-bold text-white text-sm">2. Technical Trainer Providing Services</div>
                                        <p className="text-slate-400 text-xs mt-0.5 font-light">Subject-specific trainer sourcing and deployment across Java Full Stack, Python, MERN/MEAN, Web Dev, AI, GenAI, and Software Testing.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-950/60 border border-white/10">
                                    <Globe className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-bold text-white text-sm">3. Application Development</div>
                                        <p className="text-slate-400 text-xs mt-0.5 font-light">Modern websites, college and institutional websites, web applications, custom software, and e-commerce portals.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-950/60 border border-white/10">
                                    <BookOpen className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                                    <div>
                                        <div className="font-bold text-white text-sm">4. Online Technical Courses</div>
                                        <p className="text-slate-400 text-xs mt-0.5 font-light">Structured online tracks in Java Full Stack, Python Full Stack, MERN Stack, Web Development, AI, Generative AI, and Data Science.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Operating Principles & Partners */}
                    <div className="lg:col-span-5 bg-gradient-to-b from-brand-900 to-brand-950 border border-white/10 p-8 sm:p-10 rounded-2xl backdrop-blur-md shadow-2xl flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2 block">
                                How We Work
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-6">
                                Institutional Standards
                            </h2>

                            <div className="space-y-6 mb-8">
                                {principles.map((pr, idx) => (
                                    <div key={idx} className="border-b border-white/10 pb-5 last:border-b-0 last:pb-0">
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                            <h3 className="font-bold text-white text-sm uppercase tracking-wide">{pr.title}</h3>
                                        </div>
                                        <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed pl-6">{pr.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="pt-6 border-t border-white/10">
                            <div className="flex items-center gap-2 text-xs font-mono text-teal-400 uppercase tracking-widest mb-3">
                                <Building2 className="w-4 h-4" />
                                Primary Collaborators
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {targetPartners.map((p, idx) => (
                                    <span key={idx} className="text-[11px] px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-200">
                                        {p}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom CTA Banner */}
                <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto backdrop-blur-md shadow-2xl">
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-3">
                        Collaborate with Aspire Info
                    </h2>
                    <p className="text-slate-300 text-sm max-w-xl mx-auto mb-8 font-light leading-relaxed">
                        Connect with our team to organize a college technical training program, request a domain trainer, or discuss an application project.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/college-training#enquiry-form">
                            <Button variant="secondary" className="px-7 py-3.5 text-xs uppercase tracking-wider">
                                Partner with Us &rarr;
                            </Button>
                        </Link>
                        <Link href="/trainers">
                            <Button variant="outline" className="px-7 py-3.5 text-xs uppercase tracking-wider bg-white/5 border-teal-400/40 text-teal-200 hover:bg-teal-500/15">
                                Request a Technical Trainer
                            </Button>
                        </Link>
                        <a
                            href={getWhatsAppUrl("general")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
