import type { Metadata } from "next";
import { Geist, Geist_Mono, Mulish } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import SideBar from "@/src/feature/sidebar/SideBar";
import SearchBox from "@/src/feature/search/SearchBox";

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // tùy chọn
});

export const metadata: Metadata = {
  title: "Web nghe nhạc",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${mulish.className} antialiased `}>
       <div className="flex items-stretch">
          <SideBar /> 
          <Providers>
          <div className="container-x pb-10 sm:pt-5 pt-2 text-white bg-linear-to-r from-gray-950 to-gray-700 h-screen w-full overflow-y-scroll scroll-hidden">
            <SearchBox />
            {children}
          </div>
        </Providers>
        </div>
      </body>
    </html>
  );
}
