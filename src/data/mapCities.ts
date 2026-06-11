import type { CountryId, MapGeoId } from "../types/game";

export type MapCityDefinition = {
  id: string;
  geoId: MapGeoId;
  name: string;
  coordinates: [number, number];
  ownerCountryId: CountryId;
  isCapital: boolean;
};

export const coreMapCities: MapCityDefinition[] = [
  {
    id: "city-moscow",
    geoId: "643",
    name: "Москва",
    coordinates: [37.62, 55.75],
    ownerCountryId: "russia",
    isCapital: true,
  },
  {
    id: "city-spb",
    geoId: "643",
    name: "Санкт-Петербург",
    coordinates: [30.32, 59.93],
    ownerCountryId: "russia",
    isCapital: false,
  },
  {
    id: "city-berlin",
    geoId: "276",
    name: "Берлин",
    coordinates: [13.4, 52.52],
    ownerCountryId: "germany",
    isCapital: true,
  },
  {
    id: "city-paris",
    geoId: "250",
    name: "Париж",
    coordinates: [2.35, 48.86],
    ownerCountryId: "france",
    isCapital: true,
  },
  {
    id: "city-london",
    geoId: "826",
    name: "Лондон",
    coordinates: [-0.12, 51.5],
    ownerCountryId: "britain",
    isCapital: true,
  },
  {
    id: "city-vienna",
    geoId: "040",
    name: "Вена",
    coordinates: [16.37, 48.21],
    ownerCountryId: "austria",
    isCapital: true,
  },
  {
    id: "city-ankara",
    geoId: "792",
    name: "Анкара",
    coordinates: [32.85, 39.92],
    ownerCountryId: "ottoman",
    isCapital: true,
  },
  {
    id: "city-istanbul",
    geoId: "792",
    name: "Стамбул",
    coordinates: [28.97, 41.01],
    ownerCountryId: "ottoman",
    isCapital: false,
  },
];

export function getCitiesForMapView(zoom: number): MapCityDefinition[] {
  if (zoom < 2.2) {
    return coreMapCities.filter((city) => city.isCapital);
  }

  return coreMapCities;
}
