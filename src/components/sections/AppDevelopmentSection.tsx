import Link from 'next/link';
import { Globe, Layers, Code2, Building2, ShoppingBag, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { getWhatsAppUrl } from '@/lib/constants';

const appServices = [
    { icon: Globe, title: "Website Creation", desc: "Clean, fast, mobile-responsive websites engineered for credibility and clear communication." },
    { icon: Layers, title: "Web Application Development", desc: "Interactive client portals, dashboards, and scalable full-stack web applications." },
    { icon: Code2, title: "Custom Software Development", desc: "Tailored software tools built around specific organizational workflows and automation needs." },
    { icon: Building2, title: "College Website Development", desc: "Institutional and department websites designed for colleges, admissions, and academic notices." },
    { icon: ShoppingBag, title: "Business & E-Commerce Apps", desc: "Reliable digital platforms and storefronts for growing startups and enterprises." }
];

export function AppDevelopmentSection() {
    return (
        <section id="app-development" className="py-24 bg-brand-950 text-white border-b border-white/10 relative overflow-hidden">
            <div className="absolute bottom-0 -left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none mix-blend-screen" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-400/30 bg-blue-500/10 text-blue-300 font-bold text-xs uppercase tracking-wider mb-4">
                            Priority 3 • Digital Engineering
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                            Application Development{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-blue-400 to-accent-400">
                                Services
                            </span>
                        </h2>
                        <p className="text-slate-300/80 text-base font-light mt-3 max-w-2xl">
                            Aspire Info develops modern websites and web applications to support educational institutions, startups and businesses.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3 shrink-0">
                        <Link href="/web-services">
                            <Button variant="secondary" className="px-6 py-3 text-xs uppercase tracking-wider">
                                Discuss Your Project &rarr;
                            </Button>
                        </Link>
                        <a
                            href={getWhatsAppUrl("app-development")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded font-bold text-xs uppercase tracking-wider bg-white/5 border border-teal-400/40 text-teal-200 hover:bg-teal-500/15 transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                    {appServices.map((svc, idx) => {
                        const Icon = svc.icon;
                        return (
                            <div
                                key={idx}
                                className="bg-brand-900/80 border border-white/10 rounded-2xl p-6 hover:border-teal-400/40 transition-all backdrop-blur-md flex flex-col justify-between"
                            >
                                <div>
                                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-300 flex items-center justify-center mb-4">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-base font-bold text-white mb-2">{svc.title}</h3>
                                    <p className="text-xs text-slate-300/80 leading-relaxed font-light">{svc.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
