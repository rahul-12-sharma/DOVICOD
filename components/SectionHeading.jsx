export default function SectionHeading({
    eyebrow,
    title,
    description,
    center = false,
}) {
    return (
        <div className={center ? "mx-auto mb-12 max-w-3xl text-center" : "mb-12 max-w-3xl"}>
            {eyebrow && (
                <span className="font-bold uppercase tracking-[0.2em] text-[#0057b8]">
                    {eyebrow}
                </span>
            )}

            <h2 className="mt-3 text-3xl font-black leading-tight text-gray-950 md:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="mt-5 text-lg leading-8 text-gray-600">{description}</p>
            )}
        </div>
    );
}