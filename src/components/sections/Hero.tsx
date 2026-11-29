"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import Link from 'next/link';
import {
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    GraduationCap,
    Code2,
    Cpu,
    MonitorPlay
} from 'lucide-react';

const heroSlides = [
    {
        badge: "College Technical Training Partner",
        title: "Empowering Colleges with Industry-Oriented Technical Training",
        highlightWords: "Industry-Oriented Technical Training",
        description:
            "Aspire Info partners with educational institutions to deliver practical technical training, hands-on workshops, project-based learning, and emerging technology education.",
        primaryCTA: { label: "Explore College Training", href: "/college-training" },
        secondaryCTA: { label: "Partner with Aspire Info", href: "/college-training#enquiry-form" },
        terminalHeader: "college-workshop-lab.ts",
        terminalLines: [
            { text: "$ aspire schedule --institution='Engineering & Arts Colleges'", color: "text-white" },
            { text: "Configuring hands-on lab environment...", color: "text-slate-400" },
            { text: "✓ Coding Workshops & Live Labs Active", color: "text-teal-400" },
            { text: "✓ Java Full Stack, Python, Web Dev, AI & GenAI", color: "text-teal-400" },
            { text: "✓ 30-Hr, 40-Hr & Semester-Based Custom Modules", color: "text-blue-300 font-bold" }
        ],
        labTiles: [
            { icon: Code2, label: "Coding Workshops", sub: "Live Practical Labs" },
            { icon: Cpu, label: "AI & GenAI Training", sub: "LLMs & Prompting" },
            { icon: MonitorPlay, label: "Computer Labs", sub: "Student Mini-Projects" },
            { icon: GraduationCap, label: "Faculty & Depts", sub: "Semester Aligned" }
        ]
    },
    {
        badge: "Priority 2 • Technical Trainer Services",
        title: "Technical Trainers Matched to Your Requirements",
        highlightWords: "Matched to Your Requirements",
        description:
            "Aspire Info supports engineering colleges, training institutes, and corporate organizations with verified technical trainers for short-term and long-term engagements.",
        primaryCTA: { label: "Request a Technical Trainer", href: "/trainers" },
        secondaryCTA: { label: "View Domains", href: "#trainer-services" },
        terminalHeader: "trainer-sourcing.ts",
        terminalLines: [
            { text: "$ aspire match-trainer --stack='FullStack, AI, Python, QA'", color: "text-white" },
            { text: "Matching domain specialists...", color: "text-slate-400" },
            { text: "✓ Java Full Stack, MERN, MEAN & Python Trainers", color: "text-teal-400" },
            { text: "✓ AI, Generative AI & Software Testing Trainers", color: "text-teal-400" },
            { text: "✓ Online Live & On-Campus Offline Delivery", color: "text-blue-300 font-bold" }
        ],
        labTiles: [
            { icon: Code2, label: "Trainer Sourcing", sub: "Vetted Specialists" },
            { icon: GraduationCap, label: "College & Corporate", sub: "Custom Schedules" },
            { icon: MonitorPlay, label: "Online & Offline", sub: "Flexible Delivery" },
            { icon: Cpu, label: "Domain Matching", sub: "Full Stack, AI & QA" }
        ]
    },
    {
        badge: "Priority 3 • Application Development",
        title: "Modern Websites & Custom Web Applications",
        highlightWords: "Custom Web Applications",
        description:
            "Aspire Info builds responsive websites, institutional college portals, e-commerce storefronts, and custom software solutions tailored to institutional and business goals.",
        primaryCTA: { label: "Discuss Your Project", href: "/web-services" },
        secondaryCTA: { label: "View App Services", href: "#app-development" },
        terminalHeader: "app-architecture.ts",
        terminalLines: [
            { text: "$ npm run build --target=production", color: "text-white" },
            { text: "Engineering responsive Next.js modules...", color: "text-slate-400" },
            { text: "✓ College & Institutional Websites", color: "text-teal-400" },
            { text: "✓ Custom Web Apps & Business Portals", color: "text-teal-400" },
            { text: "✓ E-Commerce & Software Solutions", color: "text-blue-300 font-bold" }
        ],
        labTiles: [
            { icon: MonitorPlay, label: "College Portals", sub: "Clean & Accessible" },
            { icon: Code2, label: "Web Applications", sub: "Next.js & React" },
            { icon: Cpu, label: "Custom Software", sub: "Workflow Automation" },
            { icon: GraduationCap, label: "Business Systems", sub: "Scalable Architecture" }
        ]
    }
];

export function Hero() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % heroSlides.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [current]);

    const active = heroSlides[current];
    const titleStart = active.title.replace(active.highlightWords, "").trim();

    return (
        <section className="relative overflow-hidden bg-brand-950 min-h-[90vh] flex items-center pt-28 pb-20 border-b border-white/10">
            <div className="absolute inset-0 grid-bg opacity-30" />

            {/* Subtle Navy & Teal Accent Orbs */}
            <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-teal-500/15 rounded-full blur-[130px] mix-blend-screen pointer-events-none" />
            <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[110px] mix-blend-screen pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center min-h-[480px]"
                    >
                        {/* Left Side: Hero Copy */}
                        <div className="lg:col-span-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-400/30 bg-teal-500/10 backdrop-blur-md text-teal-300 font-semibold text-xs tracking-wider uppercase mb-6">
                                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                                {active.badge}
                            </div>

                            {current === 0 ? (
                                <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-[3.4rem] font-black text-white leading-[1.12] mb-6 tracking-tight">
                                    {titleStart}{" "}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                                        {active.highlightWords}
                                    </span>
                                </h1>
                            ) : (
                                <div role="heading" aria-level={1} className="text-3xl sm:text-5xl lg:text-5xl xl:text-[3.4rem] font-black text-white leading-[1.12] mb-6 tracking-tight">
                                    {titleStart}{" "}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                                        {active.highlightWords}
                                    </span>
                                </div>
                            )}

                            <p className="text-base sm:text-lg text-slate-300/85 mb-8 leading-relaxed max-w-xl font-light">
                                {active.description}
                            </p>

                            <div className="flex flex-wrap gap-4 mb-10">
                                <Link href={active.primaryCTA.href}>
                                    <Button variant="secondary" className="text-xs sm:text-sm px-7 sm:px-8 py-4 uppercase tracking-wider">
                                        {active.primaryCTA.label}
                                    </Button>
                                </Link>
                                <Link href={active.secondaryCTA.href}>
                                    <Button variant="outline" className="text-xs sm:text-sm px-6 sm:px-7 py-4 uppercase tracking-wider bg-white/5 border-teal-400/40 text-teal-200 hover:bg-teal-500/15 hover:text-white">
                                        {active.secondaryCTA.label}
                                    </Button>
                                </Link>
                            </div>

                            <div className="flex sm:items-center gap-5 flex-col sm:flex-row border-t border-white/10 pt-6">
                                <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                    <span>Hands-On Coding Labs</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                    <span>Project-Based Learning</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-sm font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                    <span>Online &amp; On-Campus</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Workshop & Technology Visual + Interactive Terminal Card */}
                        <div className="lg:col-span-6 relative flex flex-col gap-4 justify-center items-center">
                            <div className="relative w-full max-w-2xl bg-brand-900/95 rounded-2xl overflow-hidden shadow-2xl shadow-blue-950/60 border border-white/10">
                                <div className="w-full flex items-center justify-between px-4 py-3 bg-brand-950 border-b border-white/10">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                        <div className="w-3 h-3 rounded-full bg-teal-400/80" />
                                    </div>
                                    <div className="text-xs text-slate-400 font-mono">{active.terminalHeader}</div>
                                    <div className="text-[10px] text-teal-400 font-mono uppercase tracking-widest">Active Module</div>
                                </div>

                                <div className="p-5 sm:p-7 font-mono text-xs sm:text-sm leading-relaxed border-b border-white/10">
                                    <p className="text-slate-400 mb-2">
                                        <span className="text-teal-400 font-bold">~</span>/aspire-campus <span className="text-blue-400">training</span>
                                    </p>
                                    {active.terminalLines.map((line, idx) => (
                                        <p key={idx} className={`${line.color} mt-1.5`}>
                                            {line.text}
                                        </p>
                                    ))}
                                </div>

                                {/* Visual Lab & Workshop Activity Grid */}
                                <div className="p-4 sm:p-5 bg-brand-950/60 grid grid-cols-2 gap-3">
                                    {active.labTiles.map((tile, tIdx) => {
                                        const TileIcon = tile.icon;
                                        return (
                                            <div
                                                key={tIdx}
                                                className="flex items-center gap-3 p-3 rounded-xl bg-brand-900/80 border border-white/10"
                                            >
                                                <div className="w-9 h-9 rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                                                    <TileIcon className="w-4 h-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="text-xs font-bold text-white truncate">{tile.label}</div>
                                                    <div className="text-[11px] text-slate-400 truncate">{tile.sub}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Bottom Carousel Navigation Controls */}
                <div className="flex items-center justify-between pt-8 mt-8 border-t border-white/10">
                    <div className="flex items-center gap-2.5">
                        {heroSlides.map((_, idx) => {
                            const isCurrent = current === idx;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => setCurrent(idx)}
                                    className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 focus:outline-none ${
                                        isCurrent ? 'w-12 bg-white/20' : 'w-2.5 bg-white/20 hover:bg-white/40'
                                    }`}
                                    aria-label={`Slide ${idx + 1}`}
                                >
                                    {isCurrent && (
                                        <motion.div
                                            key={`progress-${current}`}
                                            initial={{ width: "0%" }}
                                            animate={{ width: "100%" }}
                                            transition={{ duration: 4, ease: "linear" }}
                                            className="h-full bg-gradient-to-r from-teal-400 to-accent-500 rounded-full"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                            className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors"
                            aria-label="Previous Slide"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setCurrent((prev) => (prev + 1) % heroSlides.length)}
                            className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors"
                            aria-label="Next Slide"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
