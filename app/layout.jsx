import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/utils/Navbar";
import { UserContextProvider } from "./context/userConcernContext";
import Footer from "./utils/Footer";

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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UserContextProvider>
          <Navbar />
          {children}
          <Footer/>
        </UserContextProvider>
      </body>
    </html>
  );
}
