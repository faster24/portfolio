type SectionHeadingProps = Readonly<{
    index: string;
    label: string;
    title: string;
    description?: string;
}>;

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
    return (
        <div className="mb-12 grid gap-4 border-t-2 border-[color:var(--foreground)] pt-6 md:mb-16 md:grid-cols-12 md:gap-6">
            <p className="font-mono text-sm text-[color:var(--muted-foreground)] md:col-span-3">
                <span className="text-[color:var(--accent)]">{index}</span> / {label}
            </p>
            <div className="md:col-span-9">
                <h2 className="text-4xl font-bold tracking-tight md:text-[2.25rem] lg:text-5xl">{title}</h2>
                {description ? (
                    <p className="mt-4 max-w-[72ch] text-[color:var(--muted-foreground)]">{description}</p>
                ) : null}
            </div>
        </div>
    );
}
