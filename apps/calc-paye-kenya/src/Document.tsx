import { HydrationScript, type JSX } from "@solidjs/web";

const BOOT_THEME = `(() => {
  const root = document.documentElement;
  try {
    const theme = localStorage.getItem("rates-cals:theme") === "light" ? "light" : "dark";
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0b0d0c" : "#fbfbf9");
  } catch {
    root.classList.add("dark");
  }
})();`;

const BOOT_SHARE = `(() => {
  const keys = ["amount", "currency", "period", "hours", "weeks", "employment", "deductions", "pinned", "rates"];
  const params = new URLSearchParams(location.search);
  if (keys.some((key) => params.has(key))) {
    const root = document.documentElement;
    root.dataset.booting = "share";
    setTimeout(() => delete root.dataset.booting, 5000);
  }
})();`;

export default function Document(props: { children: JSX.Element }) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b0d0c" />
        <title>rates-cals - Rate & KRA calculator</title>
        <link rel="icon" type="image/png" href={`${import.meta.env.BASE_URL}favicon-96x96.png`} sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href={`${import.meta.env.BASE_URL}favicon.svg`} />
        <link rel="shortcut icon" href={`${import.meta.env.BASE_URL}favicon.ico`} />
        <link rel="apple-touch-icon" sizes="180x180" href={`${import.meta.env.BASE_URL}apple-touch-icon.png`} />
        <link rel="manifest" href={`${import.meta.env.BASE_URL}site.webmanifest`} />
        <script innerHTML={BOOT_THEME} />
        <script innerHTML={BOOT_SHARE} />
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
