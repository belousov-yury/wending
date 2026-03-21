import RSVPForm from "../components/RSVPForm";

export default function RSVPPage() {
  return (
    <div className="invitationPage">
      <div className="sheetWrap">
        <article className="sheet sheet--rsvp" aria-label="Анкета гостя">
          <header className="sheetHero sheetHero--rsvp">
            <h1 className="sheetHeroTitle">АНКЕТА ГОСТЯ</h1>
            <div className="sheetHeroText">
              Пожалуйста, заполните форму. Мы будем рады узнать о вашем участии.
            </div>
          </header>

          <div className="sheetDivider" aria-hidden="true" />

          <section className="sheetSection" aria-label="Форма">
            <RSVPForm />
          </section>
        </article>
      </div>
    </div>
  );
}

