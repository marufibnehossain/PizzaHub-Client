interface HomeSectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
    centered?: boolean;
}

export default function HomeSectionHeading({ eyebrow, title, description, centered = false }: HomeSectionHeadingProps) {
    return (
        <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
            <p className="font-accent text-2xl font-semibold text-primary md:text-3xl">{eyebrow}</p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">{title}</h2>
            {description && <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{description}</p>}
        </div>
    );
}