import { CourseCard } from '../ui/CourseCard';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { ONLINE_COURSES_CATALOG } from '@/lib/programs';

const featuredOnlineCourses = ONLINE_COURSES_CATALOG.filter((c) =>
    ["java-fullstack", "python-fullstack", "mern-stack", "generative-ai"].includes(c.slug)
).slice(0, 3);

export function CoursesHighlight() {
    return (
        <section id="online-courses" className="py-24 bg-brand-950 text-white relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-slate-300 font-bold text-xs uppercase tracking-wider mb-4">
                            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                            Additional Service • Online Learning
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                            Learn Technology{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                                with Aspire Info.
                            </span>
                        </h2>
                        <p className="text-slate-300/80 text-sm sm:text-base font-light mt-3 max-w-2xl">
                            As an additional service for individual learners alongside our institutional college training, explore structured online programs in Java Full Stack, Python Full Stack, MERN Stack, Web Development, AI, Generative AI, and Data Science.
                        </p>
                    </div>
                    <Link href="/courses" className="shrink-0">
                        <Button variant="outline" className="px-6 py-3 text-xs uppercase tracking-wider bg-white/5 border-teal-400/40 text-teal-200 hover:bg-teal-500/15 hover:text-white whitespace-nowrap">
                            Explore Online Courses &rarr;
                        </Button>
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                    {featuredOnlineCourses.map((course) => (
                        <CourseCard
                            key={course.slug}
                            title={course.title}
                            description={course.description}
                            slug={course.slug}
                            duration={course.duration}
                            modules={course.modules}
                            tags={course.tags}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
