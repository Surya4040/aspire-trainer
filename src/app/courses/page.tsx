"use client";
import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/Button";
import {
    GraduationCap,
    Clock,
    MonitorPlay,
    CheckCircle2,
    ArrowRight,
    MessageCircle
} from 'lucide-react';
import { ONLINE_COURSES_CATALOG } from '@/lib/programs';
import { getWhatsAppUrl } from '@/lib/constants';

const categories = [
    { id: "all", label: "All Online Courses" },
    { id: "fullstack", label: "Full Stack" },
    { id: "web", label: "Web Development" },
    { id: "ai-data", label: "AI, GenAI & Data Science" },
    { id: "testing", label: "QA & Automation" }
];

export default function CoursesPage() {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredCourses = selectedCategory === "all"
        ? ONLINE_COURSES_CATALOG
        : ONLINE_COURSES_CATALOG.filter((c) => c.category === selectedCategory);

    return (
        <div className="bg-brand-950 text-white min-h-screen py-24 sm:py-28 relative overflow-hidden">
            {/* Ambient Background Orbs */}
            <div className="absolute top-1/4 -right-1/4 w-[700px] h-[700px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-teal-500/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-teal-300 font-semibold text-xs tracking-widest uppercase mb-6">
                        <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                        Online Technical Learning
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 uppercase">
                        Learn Technology <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                            with Aspire Info.
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-300/85 leading-relaxed font-light mb-6">
                        Explore structured live online courses in Java Full Stack, Python Full Stack, MERN Stack, Web Development, Artificial Intelligence, Generative AI, and Data Science with practical assignments and guided coding practice.
                    </p>
                </div>

                {/* Category Filter Pills */}
                <div className="flex justify-center mb-12 overflow-x-auto pb-2 scrollbar-none">
                    <div className="bg-brand-900 border border-white/10 p-1.5 rounded-xl inline-flex gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                                    selectedCategory === cat.id
                                        ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/30'
                                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Courses Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
                    {filteredCourses.map((course) => (
                        <div
                            key={course.slug}
                            className="group bg-brand-900/80 rounded-2xl border border-white/10 p-7 flex flex-col justify-between transition-all duration-300 hover:border-teal-400/50 hover:bg-brand-900 hover:-translate-y-1 backdrop-blur-md shadow-2xl"
                        >
                            <div>
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {course.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 text-teal-300 rounded-md"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h2 className="text-xl font-bold text-white mb-2 group-hover:text-teal-300 transition-colors">
                                    {course.title}
                                </h2>

                                <p className="text-slate-300/85 text-xs sm:text-sm mb-5 leading-relaxed font-light">
                                    {course.description}
                                </p>

                                {/* Learning Outcomes */}
                                <div className="mb-6">
                                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                                        Key Learning Outcomes
                                    </div>
                                    <ul className="space-y-1.5">
                                        {course.outcomes.map((outcome, oIdx) => (
                                            <li key={oIdx} className="flex items-start gap-2 text-xs text-slate-300 font-light">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                                                <span>{outcome}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/10 space-y-4">
                                <div className="flex items-center justify-between text-xs text-slate-400">
                                    <span className="flex items-center gap-1.5">
                                        <Clock className="w-3.5 h-3.5 text-teal-400" />
                                        {course.duration}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <MonitorPlay className="w-3.5 h-3.5 text-teal-400" />
                                        {course.format}
                                    </span>
                                </div>

                                <div className="flex gap-2">
                                    <Link
                                        href={`/courses/${course.slug}`}
                                        className="flex-1 inline-flex items-center justify-center py-2.5 px-3 text-xs font-bold uppercase tracking-wider text-white bg-white/5 group-hover:bg-gradient-to-r group-hover:from-teal-500 group-hover:to-teal-600 border border-white/10 group-hover:border-transparent rounded-xl transition-all gap-1.5"
                                    >
                                        <span>Curriculum &amp; Enquire</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                    <a
                                        href={getWhatsAppUrl("online-courses", course.title)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Enquire on WhatsApp about ${course.title}`}
                                        className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl bg-teal-600/20 border border-teal-400/40 text-teal-300 hover:bg-teal-600 hover:text-white transition-colors"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Institutional Priority Callout */}
                <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 sm:p-10 backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                            <GraduationCap className="w-7 h-7" />
                        </div>
                        <div>
                            <span className="text-[11px] font-bold text-teal-400 uppercase tracking-widest">
                                For Colleges &amp; Educational Institutions
                            </span>
                            <h3 className="text-xl font-bold text-white mt-0.5">
                                Looking for Campus Workshops or College Technical Training?
                            </h3>
                            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl font-light">
                                Explore our dedicated college training formats—1-day, 3-day, 5-day, 30-hour, 40-hour, and semester-based programs customized for student batches.
                            </p>
                        </div>
                    </div>
                    <Link href="/college-training" className="shrink-0">
                        <Button variant="secondary" className="px-7 py-3.5 text-xs uppercase tracking-wider whitespace-nowrap">
                            Explore College Training &rarr;
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
