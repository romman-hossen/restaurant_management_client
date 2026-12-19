import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Alerts from "@/components/Alerts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/context/AuthContext";
import LookProvider from "@/context/LookProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "HungryMania",
  description: "Order your favourite food",
};

export const viewport = { themeColor: "#15141f" };

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {/* Before anything is drawn, so a light site does not start dark */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if (localStorage.getItem("theme") === "light") document.documentElement.classList.remove("dark")`,
          }}
        />
        <AuthProvider>
          <LookProvider>
            <Navbar />
            <div className="flex flex-1 flex-col">{children}</div>
            <Footer />
          </LookProvider>
          {/* After LookProvider, which knows the language */}
          <Alerts />
        </AuthProvider>
      </body>
    </html>
  );
}
