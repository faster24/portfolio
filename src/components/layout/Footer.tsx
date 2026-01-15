import Link from "next/link";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black py-12 mt-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <span className="text-xl font-bold tracking-tight">Portfolio</span>
                        <p className="text-gray-400 text-sm">
                            Building digital experiences that matter.
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link
                            href="#"
                            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                        >
                            <Github className="w-5 h-5" />
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                        >
                            <Twitter className="w-5 h-5" />
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                        >
                            <Linkedin className="w-5 h-5" />
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                        >
                            <Mail className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
                <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} Developer Portfolio. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-gray-300">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="hover:text-gray-300">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
