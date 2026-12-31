
import { Download } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import InstallAppPrompt from "./InstallAppPrompt";

interface InstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{
        outcome: "accepted" | "dismissed";
        platform: string;
    }>;
}

const PROMPT_SEEN_KEY = "bmakam_install_prompt_seen";

function isAppInstalled(): boolean {
    return (
        window.matchMedia("(display-mode: standalone)").matches ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true
    );
}

function isIosDevice(): boolean {
    return (
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    );
}

export default function InstallAppButton() {
    const { lang = "en" } = useParams();
    const isBangla = lang === "bn";

    const [isOpen, setIsOpen] = useState(false);
    const [isInstalled, setIsInstalled] = useState(isAppInstalled);
    const [deferredPrompt, setDeferredPrompt] =
        useState<InstallPromptEvent | null>(null);
    const [isInstalling, setIsInstalling] = useState(false);

    const installButtonRef = useRef<HTMLButtonElement>(null);
    const returnFocusRef = useRef<HTMLElement | null>(null);

    const markPromptSeen = useCallback(() => {
        try {
            localStorage.setItem(PROMPT_SEEN_KEY, "true");
        } catch (error) {
            console.error("Could not save install preference", error);
        }
    }, []);

    const openDialog = useCallback(() => {
        const activeElement = document.activeElement;

        returnFocusRef.current =
            activeElement instanceof HTMLElement &&
                activeElement !== document.body
                ? activeElement
                : installButtonRef.current;

        markPromptSeen();
        setIsOpen(true);
    }, [markPromptSeen]);

    const closeDialog = useCallback(() => {
        setIsOpen(false);
        returnFocusRef.current?.focus();
        returnFocusRef.current = null;
    }, []);

    // Listen for browser PWA installation events.
    useEffect(() => {
        const onBeforeInstallPrompt = (event: Event) => {
            event.preventDefault();
            setDeferredPrompt(event as InstallPromptEvent);
        };

        const onAppInstalled = () => {
            setIsInstalled(true);
            setDeferredPrompt(null);
            setIsOpen(false);
        };

        window.addEventListener(
            "beforeinstallprompt",
            onBeforeInstallPrompt,
        );

        window.addEventListener("appinstalled", onAppInstalled);

        return () => {
            window.removeEventListener(
                "beforeinstallprompt",
                onBeforeInstallPrompt,
            );

            window.removeEventListener("appinstalled", onAppInstalled);
        };
    }, []);


    useEffect(() => {
        if (isInstalled) return;

        let timer: number | undefined;

        try {
            const hasSeenPrompt = localStorage.getItem(PROMPT_SEEN_KEY);

            if (!hasSeenPrompt) {
                timer = window.setTimeout(() => {
                    openDialog();
                }, 1200);
            }
        } catch (error) {
            console.error("Install prompt storage error:", error);

            timer = window.setTimeout(() => {
                openDialog();
            }, 1200);
        }

        return () => {
            if (timer !== undefined) {
                window.clearTimeout(timer);
            }
        };
    }, [isInstalled, openDialog]);


    // Trigger the native browser installation prompt.
    const install = async () => {
        if (!deferredPrompt) {
            toast.info(
                isBangla
                    ? "আপনার ব্রাউজারে সরাসরি ইনস্টল সুবিধা পাওয়া যাচ্ছে না।"
                    : "Direct installation is not available in this browser.",
            );
            return;
        }

        setIsInstalling(true);

        try {
            await deferredPrompt.prompt();

            const { outcome } = await deferredPrompt.userChoice;

            setDeferredPrompt(null);

            if (outcome === "accepted") {
                closeDialog();
            }
        } catch (error) {
            console.error("Installation failed:", error);
            toast.error("Installation failed. Please try again.");
        } finally {
            setIsInstalling(false);
        }
    };

    // Install directly from the navbar when supported.
    const handleInstallClick = () => {
        markPromptSeen();

        if (deferredPrompt) {
            void install();
            return;
        }

        openDialog();
    };

    if (isInstalled) return null;

    return (
        <>
            <button
                ref={installButtonRef}
                type="button"
                onClick={handleInstallClick}
                disabled={isInstalling}
                className="inline-flex h-11 w-11 flex-none items-center justify-center gap-2 rounded-md border border-primary/20 bg-primary/5 text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 sm:h-10 sm:w-auto sm:px-3"
                aria-label={isBangla ? "অ্যাপ ইনস্টল" : "Install App"}
                title={isBangla ? "অ্যাপ ইনস্টল" : "Install App"}
            >
                <Download size={18} aria-hidden="true" />

                <span className="hidden text-xs font-bold sm:inline">
                    {isBangla ? "অ্যাপ ইনস্টল" : "Install App"}
                </span>
            </button>

            <InstallAppPrompt
                isOpen={isOpen}
                isBangla={isBangla}
                isIos={isIosDevice()}
                canInstall={Boolean(deferredPrompt)}
                isInstalling={isInstalling}
                onClose={closeDialog}
                onInstall={() => void install()}
            />
        </>
    );
}
