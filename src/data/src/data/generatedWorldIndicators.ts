export type WorldIndicatorValue = {
  year: number;
  value: number;
};

export type RealWorldCountryIndicators = {
  name: string;
  normalizedName: string;
  iso3: string;

  population?: WorldIndicatorValue;
  gdpCurrentUsd?: WorldIndicatorValue;
  industryShareOfGdp?: WorldIndicatorValue;
  militaryExpenditureUsd?: WorldIndicatorValue;
  armedForcesPersonnel?: WorldIndicatorValue;
};

export const generatedWorldIndicatorsAt = "not-generated-yet";

export const generatedWorldIndicatorsByName: Record<
  string,
  RealWorldCountryIndicators
> = {};