import invitationCollage from "../../../assets/c__Users______AppData_Roaming_Cursor_User_workspaceStorage_c8828321182b83cd7eb4182730ccfdfc_images__________-de23e22c-4cd3-4a6e-bd48-02ea3c8ab22c.png";

type InvitationTemplateProps = {
  coupleTitle: string;
  heroTagline: string;
  heroText: string;
  dateText: string;
  locationText: string;
  dressCodeText: string;
};

export default function InvitationTemplate(props: InvitationTemplateProps) {
  const { coupleTitle, heroTagline, heroText, dateText, locationText, dressCodeText } =
    props;

  return (
    <header className="hero">
      <div className="heroInner">
        <div className="heroGrid">
          <div className="heroText">
            <div className="heroTag">{heroTagline}</div>
            <h1 className="heroTitle">{coupleTitle}</h1>
            <p className="heroLead">{heroText}</p>

            <div className="heroMeta" role="list" aria-label="Детали события">
              <div className="metaRow" role="listitem">
                <div className="metaLabel">Дата</div>
                <div className="metaValue">{dateText}</div>
              </div>
              <div className="metaRow" role="listitem">
                <div className="metaLabel">Место</div>
                <div className="metaValue">{locationText}</div>
              </div>
              <div className="metaRow" role="listitem">
                <div className="metaLabel">Стиль</div>
                <div className="metaValue">{dressCodeText}</div>
              </div>
            </div>

            <a className="button button--primary" href="#rsvp">
              Заполнить анкету
            </a>
          </div>

          <div className="heroImageWrap" aria-hidden="true">
            <img className="heroImage" src={invitationCollage} alt="" />
          </div>
        </div>

        <div className="heroStrip">
          <div className="stripItem">
            <span className="stripLabel">Совет</span>
            <span className="stripValue">Ответьте до даты X</span>
          </div>
          <div className="stripItem">
            <span className="stripLabel">Если не сможете</span>
            <span className="stripValue">Мы будем рады поздравлениям</span>
          </div>
        </div>
      </div>
    </header>
  );
}

