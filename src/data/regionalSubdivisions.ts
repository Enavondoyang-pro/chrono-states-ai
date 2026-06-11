import type { CountryId, MapGeoId } from "../types/game";

export type RegionalSubdivisionFeature = {
  type: "Feature";
  properties: {
    id: string;
    name: string;
  };
  geometry: {
    type: "Polygon";
    coordinates: number[][][];
  };
};

export type RegionalSubdivisionCollection = {
  parentGeoId: MapGeoId;
  countryId: CountryId;
  label: string;
  center: [number, number];
  zoom: number;
  features: RegionalSubdivisionFeature[];
};

function box(
  id: string,
  name: string,
  west: number,
  south: number,
  east: number,
  north: number
): RegionalSubdivisionFeature {
  return {
    type: "Feature",
    properties: { id, name },
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [west, south],
          [east, south],
          [east, north],
          [west, north],
          [west, south],
        ],
      ],
    },
  };
}

export const regionalSubdivisionsByCountryId: Record<
  CountryId,
  RegionalSubdivisionCollection
> = {
  russia: {
    parentGeoId: "643",
    countryId: "russia",
    label: "Россия",
    center: [90, 62],
    zoom: 1.65,
    features: [
      box("reg-643-nw", "Северо-Запад", 19, 57, 42, 70),
      box("reg-643-center", "Центр", 30, 52, 55, 60),
      box("reg-643-volga", "Поволжье", 44, 48, 60, 56),
      box("reg-643-south", "Юг", 36, 43, 50, 50),
      box("reg-643-siberia", "Сибирь", 60, 50, 120, 65),
      box("reg-643-far-east", "Дальний Восток", 120, 45, 180, 68),
    ],
  },
  germany: {
    parentGeoId: "276",
    countryId: "germany",
    label: "Германия",
    center: [10.5, 51.2],
    zoom: 5.2,
    features: [
      box("reg-276-north", "Север", 6, 52.5, 14.5, 55.2),
      box("reg-276-west", "Запад", 5.8, 49.8, 9.5, 52.6),
      box("reg-276-east", "Восток", 11.5, 50.2, 15.2, 54.5),
      box("reg-276-south", "Юг", 7.5, 47.2, 13.8, 50.5),
    ],
  },
  france: {
    parentGeoId: "250",
    countryId: "france",
    label: "Франция",
    center: [2.5, 46.6],
    zoom: 4.8,
    features: [
      box("reg-250-north", "Север", -1.8, 48.8, 8.2, 51.2),
      box("reg-250-west", "Запад", -5.2, 46.2, 0.2, 49.5),
      box("reg-250-center", "Центр", -0.5, 45.5, 5.5, 48.8),
      box("reg-250-south", "Юг", 0.5, 42.5, 7.8, 45.8),
    ],
  },
  britain: {
    parentGeoId: "826",
    countryId: "britain",
    label: "Британия",
    center: [-2.5, 54.5],
    zoom: 4.6,
    features: [
      box("reg-826-scotland", "Шотландия", -8.5, 55.2, -0.5, 60.9),
      box("reg-826-england-n", "Север Англии", -3.8, 52.8, 1.8, 55.8),
      box("reg-826-england-s", "Юг Англии", -5.8, 50.0, 1.8, 52.9),
      box("reg-826-wales", "Уэльс", -5.8, 51.2, -2.5, 53.5),
    ],
  },
  austria: {
    parentGeoId: "040",
    countryId: "austria",
    label: "Австрия",
    center: [14.2, 47.6],
    zoom: 5.4,
    features: [
      box("reg-040-east", "Восток", 15.0, 46.8, 17.2, 49.2),
      box("reg-040-west", "Запад", 9.4, 46.8, 12.8, 48.4),
      box("reg-040-south", "Юг", 12.8, 46.4, 16.2, 47.4),
      box("reg-040-north", "Север", 12.8, 47.4, 16.8, 48.8),
    ],
  },
  ottoman: {
    parentGeoId: "792",
    countryId: "ottoman",
    label: "Османская империя / Турция",
    center: [35.5, 39.2],
    zoom: 4.2,
    features: [
      box("reg-792-west", "Запад", 26.0, 36.0, 32.0, 41.5),
      box("reg-792-central", "Центр", 32.0, 37.0, 38.5, 41.5),
      box("reg-792-east", "Восток", 38.5, 37.0, 44.8, 41.5),
      box("reg-792-south", "Юг", 30.0, 36.0, 42.0, 37.5),
    ],
  },
};

export function getRegionalSubdivisions(
  countryId: CountryId
): RegionalSubdivisionCollection | null {
  return regionalSubdivisionsByCountryId[countryId] ?? null;
}

export const coreCountryIdsForRegionalMap: CountryId[] = [
  "russia",
  "germany",
  "france",
  "britain",
  "austria",
  "ottoman",
];
