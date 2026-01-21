import { BurgerArea } from "@/components/BurgerArea";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroArea } from "@/components/HeroArea";
import { SearchArea } from "@/components/SearchArea";
import { ContextFilter } from "@/contexts/Context"

export default function Page() {
  return (
    <div>
      <ContextFilter>
        <Header />
        <HeroArea />
        <SearchArea />
        <BurgerArea />
        <Footer />
      </ContextFilter>
    </div>     
  );
}
