import Reto1 from "@/components/Reto1";
import Reto3 from "@/components/Reto3";
import Reto4 from "@/components/Reto4";
import Reto5 from "@/components/Reto5";

export default function Home() {
  return (
    <main className="flex flex-col gap-16 py-10">
      <Reto1 />
      <Reto3 />
      <Reto4 />
      <Reto5 />
    </main>
  );
}