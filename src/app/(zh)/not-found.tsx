import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NotFoundView } from "@/components/NotFoundView";

export default function NotFound() {
  return (
    <>
      <Header />
      <NotFoundView lang="zh" />
      <Footer />
    </>
  );
}
