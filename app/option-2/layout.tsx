import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import { V2Header } from "@/components/v2/Header";
import { V2Footer } from "@/components/v2/Footer";
import { SubscribeProvider } from "@/components/Subscribe";

export default function OptionTwoLayout({ children }: { children: React.ReactNode }) {
  return (
    <SubscribeProvider>
      <div className="font-inter">
        <V2Header />
        <main id="content">{children}</main>
        <V2Footer />
      </div>
    </SubscribeProvider>
  );
}
