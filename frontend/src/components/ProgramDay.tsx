type ProgramItem = { time: string; text: string };

export default function ProgramDay({ items }: { items: ProgramItem[] }) {
  return (
    <div className="programGrid">
      {items.map((it) => (
        <div className="programItem" key={`${it.time}-${it.text}`}>
          <div className="programTime">{it.time}</div>
          <div className="programText">{it.text}</div>
        </div>
      ))}
    </div>
  );
}

