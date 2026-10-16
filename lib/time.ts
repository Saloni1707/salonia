export function ago(iso: string) {
    const sec = Math.floor((Date.now() - new Date(iso).getTime() / 1000));
    if (sec < 60) return "just now";
    if (sec < 3600) return `${Math.floor(sec / 60)} min ago`;
    if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
    if (sec < 86400 * 7) return `${Math.floor(sec / 86400)}d ago`
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export const isFresh = (iso: string) => Date.now() - new Date(iso).getTime() < 86400000;