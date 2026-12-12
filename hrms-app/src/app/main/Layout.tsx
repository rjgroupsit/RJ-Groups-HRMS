
import Footer from "@/src/components/Layout.tsx/Footer";
import MainLayoutClient from "./MainLayoutClient";


export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MainLayoutClient footer={<Footer />}>
      {children}
    </MainLayoutClient>
  );
}
