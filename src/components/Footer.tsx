export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-border-color mt-16">
            <div className="max-w-5xl mx-auto px-6 py-8">
                <p className="text-xs text-text-muted text-center">
                    <span className="text-terminal-green/50">&copy;</span> {currentYear} t3rminux
                </p>
            </div>
        </footer>
    );
}
