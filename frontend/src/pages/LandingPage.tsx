import InvitationTemplate from "../components/InvitationTemplate";
import ProgramDay from "../components/ProgramDay";
import RSVPForm from "../components/RSVPForm";
import { invitationData } from "../lib/invitationData";

export default function LandingPage() {
  return (
    <div className="invitationPage">
      <InvitationTemplate
        coupleTitle={invitationData.coupleTitle}
        heroTagline={invitationData.heroTagline}
        heroText={invitationData.heroText}
        dateText={invitationData.dateText}
        locationText={invitationData.locationText}
        dressCodeText={invitationData.dressCodeText}
      />

      <section className="section section--program" aria-label="Программа дня">
        <h2 className="sectionTitle">{invitationData.programTitle}</h2>
        <ProgramDay items={invitationData.programItems} />
      </section>

      <section id="rsvp" className="section section--rsvp" aria-label="Подтверждение присутствия">
        <h2 className="sectionTitle">Анкета гостя</h2>
        <RSVPForm />
      </section>

      <footer className="footer">
        <div className="footerInner">
          <span>С любовью, {invitationData.coupleTitle}</span>
          <span className="footerNote">Подтверждения отправляются на сервер.</span>
        </div>
      </footer>
    </div>
  );
}

