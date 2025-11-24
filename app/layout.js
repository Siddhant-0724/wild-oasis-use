import "@/app/styles/globals.css";
import Logo from "@/app/_components/Logo";
import Navigation from "@/app/_components/Navigation";
import TitleWatcher from "./_components/TitleWatcher";
export const metadata = {
  title: {
    template: "%s / Wild Oasis",
    default: "Wild Oasis",
  },
};
import { Josefin_Sans } from "next/font/google";
import Header from "./_components/Header";
import { ReservationProvider } from "./_components/ReservationContext";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-josefin-sans",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefinSans.className} relative bg-primary-950 text-primary-100 min-h-screen flex flex-col`}
      >
        <TitleWatcher />
        <header>
          <Header />
        </header>

        <div className="flex-1 grid px-8 py-12">
          <main className="max-w-7xl w-full align-middle mx-auto">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>
      </body>
    </html>
  );
}
