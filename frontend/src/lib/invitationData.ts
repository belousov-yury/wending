export type RSVPAnswers = {
  fullName: string;
  contact: string;
  guestsCount: number;
  willAttend: boolean;
  dietaryNotes?: string;
  message?: string;
};

export const invitationData = {
  coupleTitle: "Николай и Юлия",
  heroTagline: "Дорогие гости!",
  heroText:
    "Мы будем рады разделить этот день с вами. Пожалуйста, подтвердите ваше присутствие — и если нужно, оставьте пожелания.",
  dateText: "20 июля 2026, в 16:00",
  locationText: "Ресторан «Вендинг», г. Москва",
  dressCodeText: "Dress code: элегантный вечерний стиль",
  programTitle: "Программа дня",
  programItems: [
    { time: "15:30", text: "Сбор гостей, приветственный напиток" },
    { time: "16:00", text: "Торжественная церемония" },
    { time: "16:45", text: "Фотосессия" },
    { time: "18:00", text: "Ужин и тосты" },
    { time: "19:30", text: "Танцы и музыка" },
  ],
};

