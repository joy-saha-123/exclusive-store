import { Poppins } from "next/font/google";
import "./globals.css";
import TopHeader from "@/components/layout/TopHeader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ShopProvider } from "@/context/ShopContext";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Exclusive",
  description: "Ecommerce website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <ShopProvider>
          <TopHeader />
          <Header />
          {children}
          <Footer />
        </ShopProvider>
      </body>
    </html>
  );
}