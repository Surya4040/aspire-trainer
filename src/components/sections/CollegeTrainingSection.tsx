import Link from 'next/link';
import {
    GraduationCap,
    Clock,
    CheckCircle2,
    ArrowRight,
    Layers,
    MessageCircle,
    Calendar
} from 'lucide-react';
import { Button } from '../ui/Button';
import { COLLEGE_TRAINING_PROGRAMS, TRAINING_FORMATS } from '@/lib/programs';
import { getWhatsAppUrl } from '@/lib/constants';

export function CollegeTrainingSection({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
    return (
        <section id="college-training" className="py-24 bg-brand-950 text-white relative overflow-hidden border-b border-white/10">
            <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none mix-blend-screen" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-300 font-bold text-xs uppercase tracking-wider mb-4">
                        <GraduationCap className="w-4 h-4" />
                        Primary Focus • Institutional Training
                    </div>
                    {isStandalonePage ? (
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5 uppercase">
                            Technical Training <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                                for Colleges
                            </span>
                        </h1>
                    ) : (
                        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-5 uppercase">
                            Technical Training{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                                for Colleges
                            </span>
                        </h2>
                    )}
                    <p className="text-slate-300/85 text-base sm:text-lg font-light leading-relaxed">
                        We collaborate with colleges to provide practical, industry-oriented technical training programs that help students develop programming skills, build projects, and gain exposure to emerging technologies.
                    </p>
                </div>

                {/* 5 Core College Training Program Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
                    {COLLEGE_TRAINING_PROGRAMS.map((program) => (
                        <div
                            key={program.id}
                            className="group relative bg-brand-900/80 rounded-2xl border border-white/10 p-7 flex flex-col justify-between transition-all duration-300 hover:border-teal-400/50 hover:bg-brand-900 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-500/10 backdrop-blur-md"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-4">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 bg-teal-500/10 border border-teal-400/30 text-teal-300 rounded-md">
                                        College Program
                                    </span>
                                    <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                                        <Clock className="w-3.5 h-3.5 text-teal-400" />
                                        {program.format.split("/")[0].trim()}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">
                                    {program.title}
                                </h3>

                                <p className="text-slate-300/85 text-xs sm:text-sm leading-relaxed font-light mb-5">
                                    {program.description}
                                </p>

                                <div className="mb-5">
                                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                                        Technologies Covered
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {program.technologies.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="text-[11px] px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-200"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/10 space-y-3">
                                <div className="flex items-start gap-2 text-xs text-slate-300">
                                    <Layers className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                                    <span>
                                        <strong className="text-white font-semibold">Format:</strong> {program.format}
                                    </span>
                                </div>

                                <Link
                                    href={`/college-training?program=${encodeURIComponent(program.title)}#enquiry-form`}
                                    className="inline-flex items-center justify-center w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-white/5 group-hover:bg-gradient-to-r group-hover:from-teal-500 group-hover:to-teal-600 border border-white/10 group-hover:border-transparent rounded-xl transition-all duration-300 gap-2"
                                >
                                    <span>Enquire for College</span>
                                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </div>
                    ))}

                    {/* 6th Grid Card: Institutional Custom & FDP Collaborations */}
                    <div className="relative bg-gradient-to-b from-brand-900 to-brand-950 rounded-2xl border border-teal-400/30 p-7 flex flex-col justify-between shadow-2xl">
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 bg-accent-500/15 border border-accent-500/30 text-accent-300 rounded-md mb-4">
                                Custom Institutional Track
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">
                                Workshops, Skill Development &amp; FDPs
                            </h3>
                            <p className="text-slate-300/85 text-xs sm:text-sm leading-relaxed font-light mb-5">
                                We also deliver specialized skill development programs, project-based learning cohorts, emerging tech workshops, and Faculty Development Programs (FDPs) tailored to your department calendar.
                            </p>
                            <div className="space-y-2 text-xs text-slate-300 mb-6">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                    <span>Engineering &amp; Arts and Science Colleges</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                    <span>Department Syllabus Alignment</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                    <span>Online &amp; On-Campus Offline Labs</span>
                                </div>
                            </div>
                        </div>

                        <Link href="/college-training#enquiry-form" className="w-full">
                            <Button variant="secondary" className="w-full py-3 text-xs uppercase tracking-wider">
                                Request Custom Proposal &rarr;
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Training Formats Section */}
                <div id="formats" className="bg-brand-900/70 border border-white/10 rounded-2xl p-8 sm:p-10 backdrop-blur-md shadow-2xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                        <div>
                            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2">
                                <Calendar className="w-4 h-4" />
                                Flexible Academic Schedules
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                                Training Formats
                            </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300/85 max-w-md font-light">
                            The final syllabus, duration, schedule, and delivery method (online or offline) can be customized according to the college&apos;s requirements.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        {TRAINING_FORMATS.map((fmt, idx) => (
                            <div
                                key={idx}
                                className="p-5 rounded-xl bg-brand-950/80 border border-white/10 hover:border-teal-400/40 transition-colors"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                    <h4 className="text-sm font-bold text-white">{fmt.title}</h4>
                                </div>
                                <p className="text-xs text-slate-400 font-light leading-relaxed">
                                    {fmt.scope}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                        <div className="text-xs sm:text-sm text-slate-300 font-light">
                            Planning a seminar, skill development program, or semester batch for your students?
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/college-training#enquiry-form">
                                <Button variant="secondary" className="px-6 py-3 text-xs uppercase tracking-wider">
                                    Submit Training Enquiry &rarr;
                                </Button>
                            </Link>
                            <a
                                href={getWhatsAppUrl("college-training")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" />
                                WhatsApp College Team
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
