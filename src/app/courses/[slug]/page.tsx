import { CheckCircle2, Clock, BookOpen, Terminal, ShieldCheck, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Metadata } from 'next';
import { Button } from "@/components/ui/Button";
import {
    COURSE_SEO_MAP,
    FULL_AREA_SERVED_SCHEMA,
    buildCourseKeywordsForTamilNadu
} from "@/lib/seo-metadata";
import { getWhatsAppUrl } from "@/lib/constants";

export async function generateStaticParams() {
    return Object.keys(COURSE_SEO_MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const courseMeta = COURSE_SEO_MAP[slug];
    const courseTitle = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const displayTitle = courseMeta?.name || `${courseTitle} Online Course`;
    const metaDesc = courseMeta
        ? `${courseMeta.shortDesc} Online technical learning across Tamil Nadu and India with Aspire Info.`
        : `Learn ${courseTitle} online with Aspire Info through hands-on coding exercises, structured assignments, and live guidance.`;

    return {
        title: `${displayTitle} | Online Courses | Aspire Info`,
        description: metaDesc,
        alternates: {
            canonical: `https://www.aspireinfoedu.in/courses/${slug}`,
        },
        keywords: buildCourseKeywordsForTamilNadu(courseTitle),
        openGraph: {
            title: `${displayTitle} | Aspire Info`,
            description: metaDesc,
            url: `https://www.aspireinfoedu.in/courses/${slug}`,
            siteName: "Aspire Info",
            locale: "en_IN",
            type: "website",
            images: [
                {
                    url: "https://www.aspireinfoedu.in/icon-512x512.png",
                    width: 512,
                    height: 512,
                    alt: `${displayTitle} - Aspire Info`,
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title: `${displayTitle} | Aspire Info`,
            description: metaDesc,
            images: ["https://www.aspireinfoedu.in/icon-512x512.png"],
        }
    };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const courseMeta = COURSE_SEO_MAP[slug];
    const courseTitle = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const displayCourseName = courseMeta?.name || `${courseTitle} Online Course`;
    const duration = courseMeta?.duration || "Flexible Duration";
    const skills = courseMeta?.skills || [courseTitle];
    const outcomes = courseMeta?.outcomes || [
        `Develop practical programming foundations in ${courseTitle}`,
        "Solve structured real-time coding exercises and assignments",
        "Complete a guided mini-project portfolio demonstrating applied knowledge"
    ];

    const courseSchema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": displayCourseName,
        "description": courseMeta?.shortDesc || `Structured online ${courseTitle} training with live coding sessions and hands-on practice labs.`,
        "provider": {
            "@type": "EducationalOrganization",
            "name": "Aspire Info",
            "url": "https://www.aspireinfoedu.in",
            "telephone": "+918220924040",
            "email": "aspireinfo.edu@gmail.com"
        },
        "url": `https://www.aspireinfoedu.in/courses/${slug}`,
        "inLanguage": "en-IN",
        "teaches": skills,
        "areaServed": FULL_AREA_SERVED_SCHEMA,
        "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "online",
            "inLanguage": "en-IN"
        }
    };

    const syllabusModules = [
        { phase: "Phase 1", title: "Core Fundamentals & Syntax", desc: "Foundational concepts, problem-solving logic, and structured syntax drills." },
        { phase: "Phase 2", title: "Core Framework & Applied Workflows", desc: "Real-world implementation patterns using key technologies covered in the track." },
        { phase: "Phase 3", title: "Live Coding Assignments & Integration", desc: "Connecting components, handling data flows, debugging, and writing clean code." },
        { phase: "Phase 4", title: "Guided Mini-Project & Review", desc: "Building and walking through an applied project demonstrating practical capability." }
    ];

    return (
        <div className="min-h-screen bg-brand-950 text-white relative">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
            />

            {/* Hero Section */}
            <section className="bg-brand-950 text-white pt-32 pb-20 border-b border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
                <div className="absolute top-1/4 -right-1/4 w-[700px] h-[700px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
                <div className="absolute bottom-0 -left-1/4 w-[600px] h-[600px] bg-teal-500/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-300 font-bold text-xs uppercase tracking-wider mb-6">
                        <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                        Online Technical Program
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 uppercase leading-tight">
                        {displayCourseName}
                    </h1>

                    <p className="text-base sm:text-xl text-slate-300/85 max-w-2xl mb-10 leading-relaxed font-light">
                        {courseMeta?.shortDesc || `Build practical skills in ${courseTitle} through live interactive sessions, hands-on coding exercises, and guided project work.`}
                    </p>

                    <div className="flex flex-wrap gap-3 sm:gap-4 mb-10 text-xs sm:text-sm font-medium">
                        <div className="flex items-center gap-2 bg-brand-900/80 border border-white/10 px-4 py-2.5 rounded-xl text-slate-200">
                            <Clock className="w-4 h-4 text-teal-400" />
                            <span>{duration}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-brand-900/80 border border-white/10 px-4 py-2.5 rounded-xl text-slate-200">
                            <BookOpen className="w-4 h-4 text-teal-400" />
                            <span>Structured Curriculum</span>
                        </div>
                        <div className="flex items-center gap-2 bg-brand-900/80 border border-white/10 px-4 py-2.5 rounded-xl text-slate-200">
                            <Terminal className="w-4 h-4 text-teal-400" />
                            <span>Live Online + Practice IDE</span>
                        </div>
                        <div className="flex items-center gap-2 bg-brand-900/80 border border-white/10 px-4 py-2.5 rounded-xl text-slate-200">
                            <ShieldCheck className="w-4 h-4 text-teal-400" />
                            <span>Project-Based Learning</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <Link href="/contact">
                            <Button variant="secondary" className="px-8 py-3.5 text-xs uppercase tracking-wider">
                                Enquire / Enroll Now &rarr;
                            </Button>
                        </Link>
                        <a
                            href={getWhatsAppUrl("online-courses", displayCourseName)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp Enquiry
                        </a>
                        <Link href="/portal">
                            <Button variant="outline" className="px-6 py-3.5 text-xs uppercase tracking-wider bg-white/5 border-white/10 hover:bg-white/10">
                                Try Practice Portal &rarr;
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Curriculum & Details */}
            <section className="py-20 bg-brand-950 text-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-8 space-y-10">
                        {/* Course Overview */}
                        <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 sm:p-10 backdrop-blur-md shadow-2xl">
                            <h2 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">
                                Course Overview
                            </h2>
                            <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-light mb-6">
                                This program is structured for learners seeking practical, implementation-driven understanding of {displayCourseName}. Sessions emphasize live code demonstrations, structured exercises, and practical mini-project work.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill, idx) => (
                                    <span key={idx} className="text-xs px-3 py-1 rounded bg-white/5 border border-white/10 text-teal-300 font-medium">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Learning Outcomes */}
                        <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 sm:p-10 backdrop-blur-md shadow-2xl">
                            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">
                                Learning Outcomes
                            </h3>
                            <div className="space-y-4">
                                {outcomes.map((item, i) => (
                                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-brand-950/60">
                                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                                        <span className="text-slate-200 text-xs sm:text-sm font-light">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Structured Roadmap */}
                        <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 sm:p-10 backdrop-blur-md shadow-2xl">
                            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">
                                Structured Learning Roadmap
                            </h3>
                            <div className="space-y-4">
                                {syllabusModules.map((m, idx) => (
                                    <div key={idx} className="p-5 rounded-xl border border-white/10 bg-brand-950/70">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-400">
                                                {m.phase}
                                            </span>
                                        </div>
                                        <h4 className="text-base font-bold text-white mb-1">{m.title}</h4>
                                        <p className="text-xs sm:text-sm text-slate-300 font-light">{m.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <div className="lg:col-span-4 sticky top-28 space-y-6">
                        <div className="bg-brand-900/90 border border-white/10 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
                            <div className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 mb-2">
                                Program Details
                            </div>
                            <h3 className="text-xl font-black text-white mb-6 tracking-tight">Summary</h3>

                            <div className="space-y-4 text-sm divide-y divide-white/10 mb-8">
                                <div className="flex justify-between pt-3">
                                    <span className="text-slate-400">Duration</span>
                                    <span className="font-semibold text-white">{duration}</span>
                                </div>
                                <div className="flex justify-between pt-3">
                                    <span className="text-slate-400">Learning Format</span>
                                    <span className="font-semibold text-white">Live Online + Labs</span>
                                </div>
                                <div className="flex justify-between pt-3">
                                    <span className="text-slate-400">Practice Portal</span>
                                    <span className="font-semibold text-teal-300">Included (Web IDE)</span>
                                </div>
                                <div className="flex justify-between pt-3">
                                    <span className="text-slate-400">Focus</span>
                                    <span className="font-semibold text-white">Practical Hands-On</span>
                                </div>
                            </div>

                            <Link href="/contact" className="block w-full mb-3">
                                <Button variant="secondary" className="w-full py-3.5 text-xs uppercase tracking-wider">
                                    Enquire for Upcoming Batch &rarr;
                                </Button>
                            </Link>
                        </div>

                        <div className="bg-brand-900/50 border border-white/10 rounded-xl p-6 text-center">
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                                Planning a College Batch?
                            </div>
                            <p className="text-xs text-slate-400 mb-4 font-light">
                                We customize 30-hour, 40-hour, and semester-based programs for college students.
                            </p>
                            <Link href="/college-training" className="text-xs font-bold text-teal-400 hover:text-teal-300 uppercase tracking-wider">
                                Explore College Training &rarr;
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
