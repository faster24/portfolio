import { Github, Linkedin, Mail, PenLine } from "lucide-react";
import { site } from "@/lib/site";

const links = [
    { label: "GitHub", href: site.github, icon: Github },
    { label: "LinkedIn", href: site.linkedin, icon: Linkedin },
    { label: "Medium", href: site.medium, icon: PenLine },
    { label: "Email", href: `mailto:${site.email}`, icon: Mail },
];

export function Footer() {
    return (
        <footer className="bg-[var(--foreground)] py-12 text-[color:var(--background)]">
            <div className="mx-auto grid max-w-[1280px] gap-8 px-6 md:grid-cols-12">
                <div className="md:col-span-6">
                    <p className="text-xl font-bold tracking-tight">{site.name}</p>
                    <p className="mt-2 text-sm text-[color:var(--border-strong)]">Full-Stack Developer · Pathum Thani, Thailand</p>
                </div>
                <ul className="flex items-center gap-2 md:col-span-6 md:justify-end">
                    {links.map(({ label, href, icon: Icon }) => (
                        <li key={label}>
                            <a
                                href={href}
                                target={href.startsWith("mailto:") ? undefined : "_blank"}
                                rel="noreferrer"
                                aria-label={label}
                                className="flex rounded-lg p-2 text-[color:var(--border-strong)] transition-colors duration-200 hover:text-[color:var(--background)]"
                            >
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>
                <p className="border-t border-white/15 pt-8 font-mono text-xs text-[color:var(--border-strong)] md:col-span-12">
                    © {new Date().getFullYear()} {site.name}
                </p>
            </div>
        </footer>
    );
}
