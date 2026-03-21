export default function TwoGisMap({ venueQuery, locationText }: { venueQuery: string; locationText: string }) {
  

  return (
    <div className="twoGisWrap" aria-label="Карта Yandex">
      <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3Aca4c1c3a463953db73cd437a8233e9d4c30fd5315bf052586e17288c8387bbe8&amp;source=constructor" width="562" height="400" frameborder="0"></iframe>
    </div>
  );
}

