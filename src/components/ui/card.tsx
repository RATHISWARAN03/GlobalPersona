export default function Card({
  title,
  value,
  gradient,
}: {
  title: string;
  value: string;
  gradient: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-6 shadow-xl transform transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] ${gradient}`}
    >
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10">
        <p className="text-sm text-white/70">{title}</p>
        <p className="text-4xl font-extrabold text-white mt-3">{value}</p>
      </div>
    </div>
  );
}
