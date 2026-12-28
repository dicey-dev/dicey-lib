import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader";
import "./globals.css";
import { ClerkProvider, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Header } from "@/components/header";
import { StudyProvider } from "@/components/study";
import { configured, readerId } from "@/lib/auth";
import { progressStore } from "@/lib/database";

export const metadata = {
  title: { default: "Dicey Library", template: "%s · Dicey Library" },
  description: "A library of visual, interactive lessons.",
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const id = await readerId();
  const account = !configured ? (
    <span className="muted text-sm">Guest</span>
  ) : id ? (
    <UserButton />
  ) : (
    <Link href="/sign-in" className="solid">
      Sign in
    </Link>
  );
  const app = (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header account={account} />
      <StudyProvider
        key={id ?? "guest"}
        initial={id ? progressStore().read(id) : null}
      >
        <main id="main" className="wrap">
          {children}
        </main>
      </StudyProvider>
    </>
  );
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{document.documentElement.classList.toggle("dark",localStorage.getItem("dicey:theme")==="dark")}catch{}',
          }}
        />
      </head>
      <body>
        {configured ? (
          <ClerkProvider
            signInUrl="/sign-in"
            signUpUrl="/sign-up"
            afterSignOutUrl="/"
          >
            {app}
          </ClerkProvider>
        ) : (
          app
        )}
      </body>
    </html>
  );
}
