
import Hero from "../components/Hero";
import ResearchGrid from "../components/ResearchGrid";

async function getResearch() {
  const res = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + "/api/research");
  return res.json();
}

export default async function Home() {
  const research = await getResearch();

  return (
    <main>
      <Hero />
      <ResearchGrid items={research} />
    </main>
  );
}
