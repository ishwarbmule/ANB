import React from 'react';

export const ClientMarquee = () => {
  const clients = [
    { name: "Samsung Heavy Industries", country: "South Korea", sector: "Shipbuilding & Marine", logo: "/images/overseas1.jpg" },
    { name: "Hanwha E&C / Hanwha Ocean", country: "South Korea", sector: "Industrial EPC", logo: "/images/overseas2.jpg" },
    { name: "DAEWOO E&C", country: "South Korea", sector: "Mega Infrastructure", logo: "/images/overseas3.jpg" },
    { name: "Hyundai Electric & Energy", country: "South Korea / GCC", sector: "Power Grid & Substations", logo: "/images/overseas4.jpg" },
    { name: "GS O&M / GS E&C", country: "South Korea", sector: "Operations & Maintenance", logo: "/images/overseas5.jpg" },
    { name: "Seoul Semiconductor", country: "South Korea", sector: "High-Tech Cleanroom", logo: "/images/overseas6.jpg" },
    { name: "Zeit O&M", country: "South Korea", sector: "Plant Services", logo: "/images/overseas7.jpg" },
    { name: "Al Babtain Contracting", country: "Saudi Arabia", sector: "380kV Power Transmission", logo: "/images/overseas8.jpg" },
  ];

  return (
    <section className="py-12 border-b border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#030304] overflow-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest font-semibold">
            // VERIFIED PARTNER ECOSYSTEM
          </span>
          <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-500/20">
            ● DIRECT CLIENT DEMAND CONTRACTS
          </span>
        </div>
      </div>

      {/* Marquee Track */}
      <div className="flex overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-6 py-2">
          {clients.concat(clients).map((client, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-white/[0.08] shrink-0 hover:border-zinc-400 dark:hover:border-white/20 transition-colors shadow-sm"
            >
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-zinc-200 dark:bg-zinc-900 shrink-0 border border-zinc-300 dark:border-white/10">
                <img src={client.logo} alt={client.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xs text-zinc-950 dark:text-white whitespace-nowrap">
                  {client.name}
                </span>
                <span className="font-mono text-[10px] text-zinc-500 whitespace-nowrap">
                  {client.sector} • {client.country}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
