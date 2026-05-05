import type { AppProps } from "next/app";
import Header from "../components/Header";
import "./globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Component {...pageProps} />
      </main>
    </div>
  );
}
