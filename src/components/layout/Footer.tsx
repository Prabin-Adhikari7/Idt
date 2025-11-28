import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { FOOTER_LINKS, CONTACT_INFO } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
    return (
        <footer className="bg-muted/50 border-t">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand & Newsletter */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold font-serif">Ilam Durbar Tea</h3>
                        <p className="text-sm text-muted-foreground">
                            Experience the finest organic tea from the hills of Ilam, Nepal.
                            Directly from our gardens to your cup.
                        </p>
                        <div className="space-y-2">
                            <h4 className="text-sm font-semibold">Subscribe to our newsletter</h4>
                            <div className="flex gap-2">
                                <Input placeholder="Enter your email" className="max-w-[200px]" />
                                <Button size="sm">Subscribe</Button>
                            </div>
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Shop</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {FOOTER_LINKS.shop.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="hover:text-primary transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Support</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {FOOTER_LINKS.support.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="hover:text-primary transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Contact</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li className="flex items-start gap-2">
                                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                                <span>{CONTACT_INFO.address}</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 shrink-0" />
                                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary transition-colors">
                                    {CONTACT_INFO.email}
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 shrink-0" />
                                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary transition-colors">
                                    {CONTACT_INFO.phone}
                                </a>
                            </li>
                        </ul>
                        <div className="mt-6 flex gap-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <Separator className="my-8" />

                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Ilam Durbar Tea. All rights reserved.</p>
                    <div className="flex gap-4">
                        {FOOTER_LINKS.company.map((link) => (
                            <Link key={link.href} href={link.href} className="hover:text-primary transition-colors">
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
