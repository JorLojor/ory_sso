// src/utils/clearCookies.ts

/**
 * Clear all cookies or specific cookies from the browser.
 * @param names - Optional array of cookie names to clear. If empty, clears all cookies.
 */
export function clearCookies(names?: string[]) {
    if (typeof document === "undefined") return;

    const cookies = document.cookie.split(";");
    console.log("Clearing cookies:", document.cookie);

    cookies.forEach((cookie) => {
        const [rawName] = cookie.split("=");
        const name = rawName.trim();

        if (!names || names.length === 0 || names.includes(name)) {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Lax`;
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=127.0.0.1;`;
        }
    });
}
