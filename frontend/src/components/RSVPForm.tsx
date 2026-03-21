import { useMemo, useState } from "react";

import type { RSVPAnswers } from "../lib/invitationData";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "/api";

function normalizePhoneOrEmail(value: string) {
  return value.trim();
}

export default function RSVPForm() {
  const [answers, setAnswers] = useState<RSVPAnswers>({
    fullName: "",
    contact: "",
    guestsCount: 1,
    willAttend: true,
    dietaryNotes: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "error"; message: string }
    | { kind: "success"; message: string }
  >({ kind: "idle" });

  const guestsCountMinMax = useMemo(() => ({ min: 1, max: 20 }), []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "idle" });
    setSubmitting(true);

    try {
      const payload = {
        ...answers,
        contact: normalizePhoneOrEmail(answers.contact),
        dietaryNotes: answers.dietaryNotes?.trim() || undefined,
        alcoholicNotes: answers.dietaryNotes?.trim() || undefined,
        message: answers.message?.trim() || undefined,
      };

      if (!payload.fullName) throw new Error("Укажите имя гостя.");
      if (!payload.contact) throw new Error("Укажите телефон или email.");
      if (payload.guestsCount < guestsCountMinMax.min) {
        throw new Error(`Количество гостей должно быть минимум ${guestsCountMinMax.min}.`);
      }

      const res = await fetch(`${apiBaseUrl}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const maybeJson = await res.json().catch(() => null);
        const msg = maybeJson?.error ?? "Ошибка при отправке анкеты.";
        throw new Error(msg);
      }

      const json = await res.json();
      setStatus({
        kind: "success",
        message: `Спасибо! Заявка принята (id: ${json.id}).`,
      });
      setAnswers({
        fullName: "",
        contact: "",
        guestsCount: 2,
        willAttend: true,
        dietaryNotes: "",
        message: "",
      });
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Неизвестная ошибка.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="rsvpForm" onSubmit={onSubmit}>
      {status.kind === "error" ? <div className="formNotice formNotice--error">{status.message}</div> : null}
      {status.kind === "success" ? (
        <div className="formNotice formNotice--success">{status.message}</div>
      ) : null}

      <div className="fieldGrid">
        <label className="field">
          <span className="fieldLabel">Имя и фамилия</span>
          <input
            value={answers.fullName}
            onChange={(e) => setAnswers((s) => ({ ...s, fullName: e.target.value }))}
            placeholder="Например, Анна Иванова"
            autoComplete="name"
            required
          />
        </label>

        <label className="field">
          <span className="fieldLabel">Телефон или email</span>
          <input
            value={answers.contact}
            onChange={(e) => setAnswers((s) => ({ ...s, contact: e.target.value }))}
            placeholder="+7 ... или name@email.com"
            autoComplete="email"
            required
          />
        </label>

        <label className="field">
          <span className="fieldLabel">Будете присутствовать?</span>
          <div className="radioRow">
            <label className="radio">
              <input
                type="radio"
                name="willAttend"
                checked={answers.willAttend === true}
                onChange={() => setAnswers((s) => ({ ...s, willAttend: true }))}
              />
              Да
            </label>
            <label className="radio">
              <input
                type="radio"
                name="willAttend"
                checked={answers.willAttend === false}
                onChange={() => setAnswers((s) => ({ ...s, willAttend: false }))}
              />
              Нет
            </label>
          </div>
        </label>

        <label className="field">
          <span className="fieldLabel">Сколько гостей?</span>
          <input
            type="number"
            min={guestsCountMinMax.min}
            max={guestsCountMinMax.max}
            value={answers.guestsCount}
            onChange={(e) =>
              setAnswers((s) => ({
                ...s,
                guestsCount: Number(e.target.value || guestsCountMinMax.min),
              }))
            }
          />
        </label>

        <label className="field field--wide">
          <span className="fieldLabel">Пожелания по питанию (при необходимости)</span>
          <input
            value={answers.dietaryNotes ?? ""}
            onChange={(e) => setAnswers((s) => ({ ...s, dietaryNotes: e.target.value }))}
            placeholder="Например: без глютена, вегетарианское блюдо"
          />
        </label>

        <label className="field field--wide">
          <span className="fieldLabel">Пожелания по алкоголю (при необходимости)</span>
          <input
            value={answers.alcoholicNotes ?? ""}
            onChange={(e) => setAnswers((s) => ({ ...s, alcoholicNotes: e.target.value }))}
            placeholder="Например: вино, шампанское"
          />
        </label>

        <label className="field field--wide">
          <span className="fieldLabel">Пожелания</span>
          <textarea
            value={answers.message ?? ""}
            onChange={(e) => setAnswers((s) => ({ ...s, message: e.target.value }))}
            placeholder="Коротко: что хотите пожелать паре"
            rows={4}
          />
        </label>
      </div>

      <div className="formActions">
        <button className="button button--primary" type="submit" disabled={submitting}>
          {submitting ? "Отправляем..." : "Отправить"}
        </button>
        <div className="formHint">Мы свяжемся с вами, если потребуется уточнение.</div>
      </div>
    </form>
  );
}

