function Footer() {
    return (
        <footer className="border-t border-[#DFEAE6] mt-12 px-8 py-6">

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3">

                <p className="text-[#c9c9c9] text-sm">
                    © 2026 Nexus Analytics. All rights reserved.
                </p>

                <div className="flex gap-5 text-sm text-[#c9c9c9]">
                    <a href="#" className="hover:text-[#16C784] transition">
                        Privacy Policy
                    </a>

                    <a href="#" className="hover:text-[#16C784] transition">
                        Terms
                    </a>

                    <a href="#" className="hover:text-[#16C784] transition">
                        Support
                    </a>
                </div>

            </div>

        </footer>
    );
}

export default Footer;