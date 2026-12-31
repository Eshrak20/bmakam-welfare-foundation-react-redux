
import { AnimatePresence, motion } from "framer-motion";
import {
    Download,
    Info,
    Smartphone,
    Sparkles,
    X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface InstallAppPromptProps {
    isOpen: boolean;
    isBangla: boolean;
    isIos: boolean;
    canInstall: boolean;
    isInstalling: boolean;
    onClose: () => void;
    onInstall: () => void;
}

export default function InstallAppPrompt({
    isOpen,
    isBangla,
    isIos,
    canInstall,
    isInstalling,
    onClose,
    onInstall,
}: InstallAppPromptProps) {
    const dialogRef = useRef<HTMLElement>(null);
    const actionRef = useRef<HTMLButtonElement>(null);

    const text = isBangla
        ? {
            title: "B-MAKAM অ্যাপ ইনস্টল করুন",
            description:
                "আমাদের কার্যক্রম, অনুদান এবং সেবাগুলো আরও সহজে পেতে আপনার ডিভাইসে B-MAKAM ইনস্টল করুন।",
            ios: "নিচের Share আইকনে ট্যাপ করুন। এরপর Add to Home Screen নির্বাচন করুন।",
            browser:
                "ব্রাউজারের মেনু খুলে Install app অথবা Add to Home screen নির্বাচন করুন।",
            install: "এখনই ইনস্টল করুন",
            close: "পরে করব",
            available: "আপনার ডিভাইসে ব্যবহার করুন",
            brand: "B-MAKAM Welfare Foundation",
        }
        : {
            title: "Install the B-MAKAM App",
            description:
                "Get easier access to our activities, donations and services by installing B-MAKAM on your device.",
            ios: "Tap the Share icon in Safari, then select Add to Home Screen.",
            browser:
                "Open your browser menu and select Install app or Add to Home screen.",
            install: "Install Now",
            close: "Maybe Later",
            available: "A better way to stay connected",
            brand: "B-MAKAM Welfare Foundation",
        };

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const focusTimer = window.setTimeout(() => {
            actionRef.current?.focus();
        }, 100);

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
                return;
            }

            if (event.key !== "Tab") return;

            const elements =
                dialogRef.current?.querySelectorAll<HTMLElement>(
                    'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
                );

            if (!elements?.length) return;

            const first = elements[0];
            const last = elements[elements.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {
                event.preventDefault();
                first.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.clearTimeout(focusTimer);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/65 px-4 py-6 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) onClose();
                    }}
                >
                    <motion.section
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="install-app-title"
                        aria-describedby="install-app-description"
                        className="relative my-auto w-full max-w-[440px] overflow-hidden rounded-[28px] border border-white/20 bg-background text-primary shadow-2xl"
                        initial={{ opacity: 0, y: 35, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        transition={{
                            type: "spring",
                            damping: 25,
                            stiffness: 260,
                        }}
                    >
                        {/* Header decoration */}
                        <div className="relative overflow-hidden bg-primary px-6 pb-8 pt-9 text-primary-foreground sm:px-9">
                            <div className="absolute -right-12 -top-16 size-48 rounded-full border-[25px] border-white/5" />
                            <div className="absolute -bottom-20 -left-10 size-40 rounded-full bg-white/5" />

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close installation popup"
                                className="absolute right-5 top-5 z-10 grid size-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                <X size={19} />
                            </button>

                            <div className="relative z-[1]">
                                <div className="mb-5 grid size-16 place-items-center rounded-2xl border border-white/15 bg-white/10 shadow-lg backdrop-blur-sm">
                                    <Smartphone size={32} />
                                </div>

                                <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-white/70">
                                    <Sparkles size={14} />
                                    {text.brand}
                                </div>

                                <h2
                                    id="install-app-title"
                                    className="max-w-[340px] text-2xl font-black leading-tight tracking-tight sm:text-[30px]"
                                >
                                    {text.title}
                                </h2>

                                <p className="mt-3 max-w-[340px] text-sm leading-6 text-white/75">
                                    {text.description}
                                </p>
                            </div>
                        </div>

                        {/* Popup body */}
                        <div className="px-6 py-6 sm:px-9 sm:py-8">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="grid size-10 flex-none place-items-center rounded-xl bg-primary/10 text-primary">
                                    <Download size={20} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold">
                                        {text.available}
                                    </p>
                                    <p className="mt-0.5 text-xs text-primary/55">
                                        B-MAKAM Welfare Foundation
                                    </p>
                                </div>
                            </div>

                            {!canInstall && (
                                <div className="mb-6 flex gap-3 rounded-2xl border border-primary/10 bg-secondary/60 p-4">
                                    <Info
                                        size={20}
                                        className="mt-0.5 flex-none text-primary"
                                    />

                                    <p className="text-sm leading-6 text-primary/75">
                                        {isIos ? text.ios : text.browser}
                                    </p>
                                </div>
                            )}

                            <button
                                ref={actionRef}
                                type="button"
                                onClick={onInstall}
                                disabled={isInstalling || !canInstall}
                                className="flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-lg transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Download size={18} />
                                {isInstalling ? "Installing..." : "Install Now"}
                            </button>

                            <p className="mt-4 text-center text-[11px] leading-5 text-primary/45">
                                {isBangla
                                    ? "B-MAKAM Welfare Foundation-এর সাথে যুক্ত থাকুন।"
                                    : "Stay connected with B-MAKAM Welfare Foundation."}
                            </p>
                        </div>
                    </motion.section>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
}
