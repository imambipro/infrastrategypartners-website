import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SubscribeProvider } from "@/components/Subscribe";

export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <SubscribeProvider>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </SubscribeProvider>
  );
}
