import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/910000000000?text=Hello%20Dovicod%2C%20I%20need%20help%20choosing%20a%20coding%20machine."
            target="_blank"
            rel="noreferrer"
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-105"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle />
        </a>
    );
}