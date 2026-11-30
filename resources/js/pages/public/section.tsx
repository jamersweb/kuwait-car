import { Head } from '@inertiajs/react';

export default function Section({ title }: { title: string }) {
    return (
        <>
            <Head title={title} />
            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <h1 className="text-4xl font-semibold tracking-tight text-[#142033]">
                    {title}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-[#5c6570]">
                    This page is part of the public site. The fleet and the
                    forms follow.
                </p>
            </section>
        </>
    );
}
