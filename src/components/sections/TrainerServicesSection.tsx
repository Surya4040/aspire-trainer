import Link from 'next/link';
import { Users, CheckCircle2, MessageCircle, Code2, Cpu, Terminal } from 'lucide-react';
import { Button } from '../ui/Button';
import { getWhatsAppUrl } from '@/lib/constants';

const trainerCapabilities = [
    "Technical trainer sourcing & deployment",
    "Subject-specific trainer matching aligned to batch requirements",
    "Java Full Stack, Python, Web Development, MERN & MEAN Stack trainers",
    "AI, Generative AI, and Software Testing & Automation trainers",
    "Online live remote and offline on-campus training support",
    "Short-term workshops and long-term academic or enterprise engagements"
];

const techStacks = [
    { icon: Code2, label: "Java Full Stack, Python, MERN & MEAN Stack" },
    { icon: Cpu, label: "Artificial Intelligence & Generative AI" },
    { icon: Terminal, label: "Web Development & Software Testing" }
];

export function TrainerServicesSection() {
    return (
        <section id="trainer-services" className="py-24 bg-brand-950 text-white border-b border-white/10 relative overflow-hidden">
            <div className="absolute top-1/3 -right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="bg-brand-900/80 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
                                <Users className="w-3.5 h-3.5" />
                                Priority 2 • Trainer Providing Services
                            </div>
                            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mb-4">
                                Technical Trainers for Your Training Requirements
                            </h2>
                            <p className="text-slate-300/85 text-sm sm:text-base leading-relaxed font-light mb-6">
                                Aspire Info supports colleges, training institutes and organizations by providing technical trainers based on their specific training requirements.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                {trainerCapabilities.map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link href="/trainers">
                                    <Button variant="secondary" className="px-7 py-3.5 text-xs uppercase tracking-wider">
                                        Request a Technical Trainer &rarr;
                                    </Button>
                                </Link>
                                <a
                                    href={getWhatsAppUrl("trainer-services")}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded font-bold text-xs uppercase tracking-wider bg-teal-600 hover:bg-teal-500 text-white transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    WhatsApp Trainer Desk
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-5 space-y-4">
                            {techStacks.map((stack, sIdx) => {
                                const Icon = stack.icon;
                                return (
                                    <div
                                        key={sIdx}
                                        className="p-5 rounded-xl bg-brand-950/80 border border-white/10 flex items-center gap-4"
                                    >
                                        <div className="w-11 h-11 rounded-xl bg-teal-500/15 border border-teal-400/30 text-teal-300 flex items-center justify-center shrink-0">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-white">{stack.label}</div>
                                            <div className="text-xs text-slate-400 mt-0.5 font-light">
                                                Short-term workshops &amp; long-term engagements • Online &amp; Offline
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
