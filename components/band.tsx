const tones = {
  mist: "",
  white: "bg-white",
  deep: "bg-deep text-white",
};

export function Band({
  tone = "mist",
  children,
}: {
  tone?: keyof typeof tones;
  children: React.ReactNode;
}) {
  return (
    <section className={`px-5 py-9 ${tones[tone]}`}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}

export function PageTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <Band tone="deep">
      <h1>{title}</h1>
      <p className="mt-2">{sub}</p>
    </Band>
  );
}
