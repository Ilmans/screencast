function GreetingPage({ title, desc, children }) {
    return (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="space-y-5">
                <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                    {title}
                </h1>
                <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                    {desc}
                </p>
                {children}
            </div>
        </section>
    );
}

export default GreetingPage;
