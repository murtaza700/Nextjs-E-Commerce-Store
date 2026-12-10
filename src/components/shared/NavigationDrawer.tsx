"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { TextAlignStart, X } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "New Arrivals", href: "/new-arrivals" },
  { name: "Men", href: "/men" },
  { name: "Women", href: "/women" },
  { name: "Shoes", href: "/shoes" },
  { name: "Accessories", href: "/accessories" },
  { name: "Sale", href: "/sale" },
];

export default function NavigationDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        className="p-2"
      >
        <TextAlignStart />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-100 text-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* <motion.div 
            className="fixed inset-0 z-50 text-primary"
          initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
         > */}
            {/* Backdrop */}
            <button
              aria-label="Close navigation menu"
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 h-full w-full bg-black/50"
            />

            {/* Drawer */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Main navigation"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{
                type: "tween",
                duration: 0.35,
                ease: "easeInOut",
              }}
              //   initial={{ x: "-100%" }}
              //   animate={{ x: 0 }}
              //   exit={{ x: "-100%" }}
              //   transition={{
              //     type: "tween",
              //     duration: 0.3,
              //     ease: "easeInOut",
              //   }}
              //   className="absolute left-0 top-0 flex h-dvh w-[min(88vw,380px)] flex-col bg-card p-6 shadow-2xl"
              className="fixed left-0 top-0 z-50 flex h-screen w-[88vw] max-w-95 flex-col bg-card p-6 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border pb-5">
                <h2 className="font-serif text-2xl">YOUR BRAND</h2>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                  className="text-2xl"
                >
                  <X />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 space-y-1 overflow-y-auto py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-md px-3 py-3 transition-colors hover:bg-background"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Footer */}
              <div className="border-t border-border pt-5">
                <Link href="/account" onClick={() => setIsOpen(false)}>
                  My Account
                </Link>

                <p className="mt-3 text-sm text-muted">Discover your style.</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
