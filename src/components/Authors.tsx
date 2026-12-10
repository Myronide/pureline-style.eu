import { useState } from "react";

const authors = [
  {
    name: "SyntaxJason",
    url: "https://github.com/SyntaxJason",
    share: 75,
    bar: "bg-gradient-to-r from-violet to-blue",
    dot: "bg-violet",
  },
  {
    name: "ezTxmMC",
    url: "https://github.com/ezTxmMC",
    share: 25,
    bar: "bg-accent",
    dot: "bg-accent",
  },
] as const;

export function Authors() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="max-w-sm space-y-2.5 text-xs">
      <div
        className="flex h-2 w-full overflow-hidden rounded-full bg-raised/90 p-[1px] ring-1 ring-line/80"
        aria-hidden
      >
        {authors.map((a, i) => {
          const dimmed = hovered !== null && hovered !== a.name;
          return (
            <a
              key={a.name}
              href={a.url}
              target="_blank"
              rel="noreferrer"
              title={a.name}
              onMouseEnter={() => setHovered(a.name)}
              onMouseLeave={() => setHovered(null)}
              style={{ width: `${a.share}%` }}
              className={`h-full transition-all duration-300 ${a.bar} ${i === 0 ? "rounded-l-full" : "ml-[2px] rounded-r-full"} ${dimmed ? "opacity-35" : "opacity-100"}`}
            />
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted">by</span>
        {authors.map((a) => {
          const active = hovered === a.name;
          const dimmed = hovered !== null && hovered !== a.name;
          return (
            <a
              key={a.name}
              href={a.url}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setHovered(a.name)}
              onMouseLeave={() => setHovered(null)}
              className={`btn-smooth inline-flex items-center gap-1.5 rounded-xl border bg-surface py-1 pl-1 pr-2.5 font-medium transition-all duration-200 ${active ? "border-accent bg-raised text-fg" : "border-line text-fg/90 hover:border-accent hover:bg-raised"} ${dimmed ? "opacity-55" : "opacity-100"}`}
            >
              <img
                src={`${a.url}.png?size=48`}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                className="size-5 rounded-full bg-raised object-cover"
              />
              <span>{a.name}</span>
              <span className={`size-1.5 rounded-full ${a.dot}`} aria-hidden />
            </a>
          );
        })}
      </div>
    </div>
  );
}
