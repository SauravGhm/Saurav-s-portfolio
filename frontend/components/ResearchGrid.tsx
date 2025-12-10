
export default function ResearchGrid({ items }) {
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold">Research Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {items.map((p:any) => (
          <div key={p.id} className="border p-4 rounded-xl shadow">
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-sm text-gray-500">{p.status}</p>
            <p className="mt-2">{p.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
