import "@fontsource/sarabun/400.css";
import "@fontsource/sarabun/700.css";
import "./globals.css";
import { OrderProvider } from "@/components/OrderProvider";

export const metadata = {
  title: "STVC New Year Treats Mobile",
  description: "สั่งจองเบเกอรี่เทศกาลปีใหม่",
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#9f1d35" };

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>
        <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-paper">
          <OrderProvider>{children}</OrderProvider>
        </div>
      </body>
    </html>
  );
}
