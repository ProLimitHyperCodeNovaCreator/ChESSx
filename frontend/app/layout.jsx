import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/utils/Navbar";
import { UserContextProvider } from "./context/userContext";
import Footer from "./utils/Footer";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ChESSx | IIT Patna",
  description: "Chemical Engineering Student Society",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <UserContextProvider>
            <Navbar />
            {children}
            <Footer />
          </UserContextProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}