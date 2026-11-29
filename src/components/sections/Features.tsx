import {
    Terminal,
    BookOpen,
    Code2,
    ClipboardCheck,
    Layers,
    Cpu,
    Calendar,
    SlidersHorizontal,
    Sparkles
} from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '@/lib/programs';

const featureIcons = [
    Terminal,
    BookOpen,
    Code2,
    ClipboardCheck,
    Layers,
    Cpu,
    Calendar,
    SlidersHorizontal
];

export function Features() {
    return (
        <section className="py-24 bg-brand-950 text-white border-b border-white/10 relative overflow-hidden">
            <div className="absolute top-1/2 -left-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-300 font-bold text-xs uppercase tracking-wider mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        Why Choose Aspire Info?
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
                        Built for Colleges &amp;{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                            Academic Collaborations.
                        </span>
                    </h2>
                    <p className="text-slate-300/80 text-base sm:text-lg font-light">
                        Focused on practical execution, real-time coding clarity, and institutional flexibility tailored for department outcomes.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {WHY_CHOOSE_FEATURES.map((feature, idx) => {
                        const Icon = featureIcons[idx % featureIcons.length];
                        return (
                            <div
                                key={idx}
                                className="group bg-brand-900/80 border border-white/10 rounded-2xl p-6 hover:border-teal-400/50 hover:bg-brand-900 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between backdrop-blur-md"
                            >
                                <div>
                                    <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-teal-300 transition-colors capitalize">
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-300/80 text-xs sm:text-sm leading-relaxed font-light">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
