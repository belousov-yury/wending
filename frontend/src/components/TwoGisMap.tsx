import { useEffect, useMemo, useState } from "react";

function extractCity(locationText: string) {
  // Examples: "..., г. Москва" or "..., г. Бийск"
  const match = locationText.match(/г\.\s*([^,]+)/i);
  if (match?.[1]) return match[1].trim().toLowerCase();
  return "moscow";
}

export default function TwoGisMap({ venueQuery, locationText }: { venueQuery: string; locationText: string }) {
  

  return (
    <div className="twoGisWrap" aria-label="Карта Yandex">
        <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3A92e727bfe9a614a1705cd8233f2aa1b1076e4fa8a030f92a2a10756351e186e9&amp;source=constructor" width="562" height="400" frameborder="0"/>
    </div>
  );
}

