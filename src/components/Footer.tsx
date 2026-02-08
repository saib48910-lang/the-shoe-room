export function Footer() {
    return (
        <footer id="footer" className="bg-muted/30 border-t border-white/10 py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                    <h2 className="text-2xl font-bold uppercase text-primary tracking-widest mb-2">
                        The Shoe Room
                    </h2>
                    <p className="text-muted-foreground text-sm">
                        Elevating your steps with luxury.
                    </p>
                </div>

                <div className="text-center md:text-right space-y-2 text-sm text-foreground/80">
                    <p>Bairagapettada road, beside Anantha law college,</p>
                    <p>Raghavendra Nagar, Padmavathipuram,</p>
                    <p>Tirupati, Andhra Pradesh 517501</p>
                    <p className="mt-4 text-[#D4AF37] font-medium text-lg">
                        <a href="tel:+918466865874">+91 84668 65874</a>
                    </p>
                </div>
            </div>
            <div className="mt-12 text-center text-xs text-muted-foreground/50 border-t border-white/5 pt-6">
                &copy; {new Date().getFullYear()} The Shoe Room. All rights reserved.
            </div>
        </footer>
    );
}
