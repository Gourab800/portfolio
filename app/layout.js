import "./globals.css";
import { Poppins } from "next/font/google";
import { ThemeProvider } from "next-themes";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Gourab | Full Stack Developer",
  description:
    "Portfolio of Gourab — A passionate Full Stack Developer building modern, scalable and interactive web applications.",
  keywords: ["Full Stack Developer", "React", "Next.js", "Node.js", "MongoDB", "Portfolio"],
  openGraph: {
    title: "Gourab | Full Stack Developer",
    description: "I build modern, scalable and interactive web applications.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.variable}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
