import { useEffect, useMemo, useState } from "react";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "/api";

type RSVPSubmission = {
  id: string;
  receivedAt: string;
  fullName: string;
  contact: string;
  guestsCount: number;
  willAttend: boolean;
  dietaryNotes?: string;
  alcoholicNotes?: string;
  message?: string;
};

type AdminListResponse = {
  items: RSVPSubmission[];
  total: number;
  offset: number;
  limit: number;
};

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("ru-RU", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<RSVPSubmission[]>([]);
  const [total, setTotal] = useState(0);

  const [query, setQuery] = useState("");

  async function fetchGuests() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${apiBaseUrl}/admin/rsvp?offset=0&limit=200`);

      if (!res.ok) {
        const maybeJson = await res.json().catch(() => null);
        throw new Error(maybeJson?.error ?? "Не удалось загрузить список гостей.");
      }

      const json = (await res.json()) as AdminListResponse;
      setItems(json.items);
      setTotal(json.total);
    } catch (e) {
      setItems([]);
      setTotal(0);
      setError(e instanceof Error ? e.message : "Неизвестная ошибка.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchGuests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) => {
      const hay = `${it.id} ${it.fullName} ${it.contact}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  return (
    <div className="invitationPage">
      <section className="section section--admin" aria-label="Админ-панель">
        <div className="adminHeader">
          <h2 className="sectionTitle" style={{ marginBottom: 0 }}>
            Админ-панель
          </h2>
          <div className="adminMeta">
            <span className="muted">Всего заявок: </span>
            <strong>{total}</strong>
          </div>
        </div>

        <div className="adminTableWrap">
          <div className="adminTools">
            <input
              className="adminSearch"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск: имя, телефон/email, id"
            />
            <button className="button" type="button" onClick={() => void fetchGuests()} disabled={loading}>
              Обновить
            </button>
          </div>

          {error ? <div className="formNotice formNotice--error">{error}</div> : null}
          {loading ? <div className="muted">Загрузка...</div> : null}

          <div className="adminGrid">
            {filtered.length === 0 && !loading ? <div className="muted">Ничего не найдено.</div> : null}

            {filtered.map((it) => {
              const requiredComplete = Boolean(
                it.fullName && it.contact && it.guestsCount && typeof it.willAttend === "boolean",
              );
              const dietaryComplete = Boolean((it.dietaryNotes ?? "").trim());
              const alcoholicNotes = Boolean((it.alcoholicNotes ?? "").trim());
              const messageComplete = Boolean((it.message ?? "").trim());
              return (
                <article className="guestCard" key={it.id}>
                  <div className="guestTop">
                    <div className="guestTitle">
                      <div className="guestName">{it.fullName}</div>
                      <div className="guestSub">{it.contact}</div>
                    </div>
                    <div className="guestBadges">
                      <span className={"badge " + (requiredComplete ? "badge--ok" : "badge--warn")}>
                        {requiredComplete ? "Complete" : "Incomplete"}
                      </span>
                      <span className={"badge " + (it.willAttend ? "badge--ok" : "badge--neutral")}>
                        {it.willAttend ? "Будет" : "Не будет"}
                      </span>
                    </div>
                  </div>

                  <div className="guestRow">
                    <span className="guestLabel">Гостей</span>
                    <span className="guestValue">{it.guestsCount}</span>
                  </div>
                  <div className="guestRow">
                    <span className="guestLabel">Дата</span>
                    <span className="guestValue">{formatDate(it.receivedAt)}</span>
                  </div>
                  <div className="guestRow">
                    <span className="guestLabel">ID</span>
                    <span className="guestValue mono">{it.id}</span>
                  </div>

                  <div className="guestRow">
                    <span className="guestLabel">Питание</span>
                    <span className="guestValue">{dietaryComplete ? it.dietaryNotes : "—"}</span>
                  </div>
                  <div className="guestRow">
                    <span className="guestLabel">Питание</span>
                    <span className="guestValue">{alcoholicNotes ? it.alcoholicNotes : "—"}</span>
                  </div>
                  <div className="guestRow">
                    <span className="guestLabel">Сообщение</span>
                    <span className="guestValue">{messageComplete ? it.message : "—"}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

