import { Link } from "react-router-dom";

import ProgramDay from "../components/ProgramDay";
import TwoGisMap from "../components/TwoGisMap";
import { invitationData } from "../lib/invitationData";

export default function InvitationPage() {
  return (
    <div className="invitationPage">
      <div className="sheetWrap">
        <article className="sheet" aria-label="Приглашение">
          <header className="sheetHero sheetHero--photo">
            <div className="sheetHeroTag">{invitationData.heroTagline}</div>
            <h1 className="sheetHeroTitle">Дорогие гости!</h1>
            <p className="sheetHeroText">{invitationData.heroText}</p>

            <Link
              to="/rsvp"
              className="button button--primary sheetCta"
              aria-label="Перейти к анкете"
            >
              Заполнить анкету гостя
            </Link>
          </header>

          <div className="sheetDivider" aria-hidden="true" />

          <section className="sheetSection" aria-label="Детали">
            <h2 className="sheetSectionTitle">Детали</h2>

            <div className="sheetMeta">
              <div className="sheetMetaRow">
                <span className="sheetMetaLabel">Дата</span>
                <span className="sheetMetaValue">{invitationData.dateText}</span>
              </div>
              <div className="sheetMetaRow">
                <span className="sheetMetaLabel">Место</span>
                <span className="sheetMetaValue">{invitationData.locationText}</span>
              </div>
            </div>
          </section>

          <div className="sheetDivider" aria-hidden="true" />

          <section className="sheetSection" aria-label="Программа дня">
            <h2 className="sheetSectionTitle">{invitationData.programTitle}</h2>
            <ProgramDay items={invitationData.programItems} />
          </section>

          <div className="sheetDivider" aria-hidden="true" />

          <section className="sheetSection" aria-label="Dress code">
            <h2 className="sheetSectionTitle">Dress code</h2>

            <div className="dressPalette">
              {invitationData.dressCodePalette?.map((c) => (
                <div className="dressSwatch" key={c.label} style={{ backgroundColor: c.color }}>
                  <div className="dressSwatchLabel">{c.label}</div>
                </div>
              ))}
            </div>
          </section>

          <div className="sheetDivider" aria-hidden="true" />

          <section className="sheetSection">
            <h2 className="sheetSectionTitle">Место проведения банкета</h2>
            <div className="mapHint">Монe. ​Улица Ивана Крылова, 32 к2, Бийск, Алтайский край</div>
              
            <TwoGisMap
              venueQuery={invitationData.locationText}
              locationText={invitationData.locationText}
            />
          </section>

          <footer className="sheetFooter" aria-label="Футер">
            <div className="sheetFooterText">Подтверждения отправляются на сервер.</div>
          </footer>
        </article>
      </div>
    </div>
  );
}

