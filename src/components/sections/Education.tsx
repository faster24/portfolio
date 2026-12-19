import { SectionHeading } from "@/components/ui/SectionHeading";

const degrees = [
    {
        degree: "B.Sc. in Information and Communication Technology",
        school: "Rangsit University International College, Thailand",
        period: "2024 – 2026",
    },
    {
        degree: "B.E. Information Technology (not completed)",
        school: "Technological University Meiktila, Myanmar",
        period: "2016 – 2020",
        note: "Studies ended after universities in Myanmar closed (COVID-19).",
    },
];

const languages = [
    { name: "English", level: "C1" },
    { name: "Myanmar", level: "Native" },
];

export function Education() {
    return (
        <section id="education" className="scroll-mt-16 bg-[var(--surface-muted)] py-[clamp(4rem,8vw,8rem)]">
            <div className="mx-auto max-w-[1280px] px-6">
                <SectionHeading index="04" label="Education" title="Education & languages" />

                <div className="grid gap-12 md:grid-cols-12 md:gap-6">
                    <ul className="md:col-span-8">
                        {degrees.map((item) => (
                            <li key={item.degree} className="border-t border-[color:var(--border-strong)] py-6">
                                <p className="font-mono text-sm text-[color:var(--muted-foreground)]">{item.period}</p>
                                <h3 className="mt-2 text-xl font-bold tracking-tight">{item.degree}</h3>
                                <p className="mt-1 text-[color:var(--muted-foreground)]">{item.school}</p>
                                {item.note ? <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{item.note}</p> : null}
                            </li>
                        ))}
                    </ul>

                    <div className="md:col-span-3 md:col-start-10">
                        <h3 className="border-t border-[color:var(--border-strong)] pt-6 text-sm font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]">
                            Languages
                        </h3>
                        <dl className="mt-4 space-y-3">
                            {languages.map((language) => (
                                <div key={language.name} className="flex justify-between gap-4">
                                    <dt className="text-lg">{language.name}</dt>
                                    <dd className="font-mono text-sm text-[color:var(--muted-foreground)]">{language.level}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}
