import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata = {
  title: {
    default: "Muhammed Aslam — Software Developer",
    template: "%s | Muhammed Aslam",
  },
  description:
    "Full-stack software developer focused on practical business applications, internal tools and management systems.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a
          className="absolute -top-24 left-5 z-50 bg-white p-3 text-black focus:top-2"
          href="#main"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
