export default function StatsBlock() {
  const stats = [
    { label: 'HEIGHT', value: "5'9.5\" / 176cm" },
    { label: 'BUST', value: '31.5" / 80cm' },
    { label: 'WAIST', value: '23.5" / 60cm' },
    { label: 'HIPS', value: '34.5" / 88cm' },
    { label: 'DRESS', value: '2 US / 34 EU' },
    { label: 'SHOE', value: '8.5 US / 39 EU' },
    { label: 'HAIR', value: 'Dark Brown' },
    { label: 'EYES', value: 'Brown' },
  ];

  return (
    <div className="font-mono text-xs sm:text-sm grid grid-cols-2 gap-x-8 gap-y-4 pt-8 border-t border-sand/20">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between border-b border-sand/10 pb-2">
          <span className="text-mid-gray tracking-widest">{stat.label}</span>
          <span className="text-off-white">{stat.value}</span>
        </div>
      ))}
    </div>
  );
}
