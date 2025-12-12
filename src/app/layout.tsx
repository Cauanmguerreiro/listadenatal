import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { FirebaseClientProvider } from "@/firebase/client-provider";

export const metadata: Metadata = {
  title: "Lista de Natal",
  description: "Organize a ceia de Natal perfeita com seus amigos e família!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Alegreya+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          "font-body antialiased"
        )}
      >
        <FirebaseClientProvider>
          <div className="fixed inset-0 w-full h-full bg-cover bg-fixed bg-no-repeat bg-[url('https://images.unsplash.com/photo-1512163143279-df8323FD3b64?q=80&w=2000')] dark:hidden" />
          <div className="fixed inset-0 w-full h-full bg-cover bg-fixed bg-no-repeat hidden dark:block bg-[url('https://images.unsplash.com/photo-1544890225-2f3faec4446f?q=80&w=2000')]" />
          <div className="fixed inset-0 w-full h-full bg-black/10 dark:bg-black/30" />
          <div className="relative z-10">
            {children}
          </div>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
