export type RSVPAnswers = {
  fullName: string;
  contact: string;
  guestsCount: number;
  willAttend: boolean;
  dietaryNotes?: string;
  alcoholicNotes?: string;
  message?: string;
};

export const invitationData = {
  coupleTitle: "Кирилл и Евангелина",
  heroTagline: "",
  heroText:
    "Мы будем рады разделить этот день с вами. Пожалуйста, подтвердите ваше присутствие — и если нужно, оставьте пожелания.",
  dateText: "2 июля 2026, в 16:00",
  locationText: "Шатёр «Моне», г. Бийск",
  dressCodeText: "Dress code: элегантный вечерний стиль",
  dressCodePalette: [
    { label: "", color: "#5C4536" },
    { label: "", color: "#856A58" },
    { label: "", color: "#D8CCB5" },
    { label: "", color: "#E1D4C6" },
    { label: "", color: "#AFBEA5" },
    { label: "", color: "#5D6844" },
  ],
  programTitle: "Программа дня",
  programItems: [
    { time: "15:30", text: "Сбор гостей, приветственный напиток" },
    { time: "16:00", text: "Торжественная церемония" },
    { time: "16:45", text: "Фотосессия" },
    { time: "18:00", text: "Ужин и тосты" },
    { time: "19:30", text: "Танцы и музыка" },
  ],
};

