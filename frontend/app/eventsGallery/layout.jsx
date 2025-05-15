import { ThemeProvider } from "@/components/theme-provider";

export const metadata = {
  title: "Club Events Showcase",
  description: "Discover and join our exciting upcoming events and activities",
};

export default function RootLayout({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}
