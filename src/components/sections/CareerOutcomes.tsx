import { GraduationCap, BookOpen, Building2, Users, Briefcase } from 'lucide-react';

const partners = [
    { icon: <GraduationCap className="w-6 h-6 text-teal-400" />, title: "Engineering Colleges", subtitle: "Workshops, 30–40 Hr & Semester Training" },
    { icon: <BookOpen className="w-6 h-6 text-blue-400" />, title: "Arts & Science Colleges", subtitle: "Skill Development & Add-On Programs" },
    { icon: <Building2 className="w-6 h-6 text-accent-400" />, title: "Educational Institutions", subtitle: "Campus Labs, Web Portals & FDPs" },
    { icon: <Users className="w-6 h-6 text-teal-300" />, title: "Training Institutes", subtitle: "Subject-Specific Trainer Sourcing" },
    { icon: <Briefcase className="w-6 h-6 text-blue-300" />, title: "Corporate Organizations", subtitle: "Technical Trainers & Custom Software" }
];

export function CareerOutcomes() {
    return (
        <section className="py-16 bg-brand-950 text-white border-b border-white/10 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-10">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 block mb-2">
                        Who We Collaborate With
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                        Serving Institutions &amp; Organizations
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
                    {partners.map((partner, idx) => (
                        <div
                            key={idx}
                            className="bg-brand-900/80 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-md shadow-xl hover:border-teal-400/40 hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 mb-3">
                                {partner.icon}
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-white mb-1">
                                {partner.title}
                            </h3>
                            <p className="text-xs text-slate-400 font-light">
                                {partner.subtitle}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
