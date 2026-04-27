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

export const generatedWorldIndicatorsAt = "2026-04-26T18:45:25.497Z";

export const generatedWorldIndicatorsByIso3: Record<string, RealWorldCountryIndicators> = {
  "AFG": {
    "name": "Afghanistan",
    "normalizedName": "afghanistan",
    "iso3": "AFG",
    "population": {
      "year": 2024,
      "value": 42647492
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 17152234636.8715
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 13.4498227120978
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 278250788.014927
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 165000
    }
  },
  "AFE": {
    "name": "Africa Eastern and Southern",
    "normalizedName": "africa eastern and southern",
    "iso3": "AFE",
    "population": {
      "year": 2024,
      "value": 769280888
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1242693542929.85
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.9484293974407
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 13659048840.3166
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1200000
    }
  },
  "AFW": {
    "name": "Africa Western and Central",
    "normalizedName": "africa western and central",
    "iso3": "AFW",
    "population": {
      "year": 2024,
      "value": 521764076
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 736384961061.523
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.1765434821094
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8015682860.17091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 532000
    }
  },
  "ALB": {
    "name": "Albania",
    "normalizedName": "albania",
    "iso3": "ALB",
    "population": {
      "year": 2024,
      "value": 2377128
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 27046429296.6673
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4011031082403
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 535472559.206879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "DZA": {
    "name": "Algeria",
    "normalizedName": "algeria",
    "iso3": "DZA",
    "population": {
      "year": 2024,
      "value": 46814308
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 269322281664.773
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.1956789537864
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21811242555.0313
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 326000
    }
  },
  "ASM": {
    "name": "American Samoa",
    "normalizedName": "american samoa",
    "iso3": "ASM",
    "population": {
      "year": 2024,
      "value": 46765
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 871000000
    }
  },
  "AND": {
    "name": "Andorra",
    "normalizedName": "andorra",
    "iso3": "AND",
    "population": {
      "year": 2024,
      "value": 81938
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4039842405.48117
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7530228782248
    }
  },
  "AGO": {
    "name": "Angola",
    "normalizedName": "angola",
    "iso3": "AGO",
    "population": {
      "year": 2024,
      "value": 37885849
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 100998916781.079
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.56731745622
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 922050813.886942
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 117000
    }
  },
  "ATG": {
    "name": "Antigua and Barbuda",
    "normalizedName": "antigua and barbuda",
    "iso3": "ATG",
    "population": {
      "year": 2024,
      "value": 93772
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2207622874.07407
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 18.9871150486925
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "ARB": {
    "name": "Arab World",
    "normalizedName": "arab world",
    "iso3": "ARB",
    "population": {
      "year": 2024,
      "value": 492612632
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3735881442514.34
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.7242298538506
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 136371136315.813
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3070000
    }
  },
  "ARG": {
    "name": "Argentina",
    "normalizedName": "argentina",
    "iso3": "ARG",
    "population": {
      "year": 2024,
      "value": 45696159
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 638365455340.04
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.9965975604249
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4177618452.20522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 103000
    }
  },
  "ARM": {
    "name": "Armenia",
    "normalizedName": "armenia",
    "iso3": "ARM",
    "population": {
      "year": 2024,
      "value": 3033500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25955275380.0321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.8570663651858
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1418011710.7943
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "ABW": {
    "name": "Aruba",
    "normalizedName": "aruba",
    "iso3": "ABW",
    "population": {
      "year": 2024,
      "value": 107995
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4265650673.00236
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 9.73591736419981
    }
  },
  "AUS": {
    "name": "Australia",
    "normalizedName": "australia",
    "iso3": "AUS",
    "population": {
      "year": 2024,
      "value": 27196812
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1757022451652.83
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5307319894404
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 33819572368.4211
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 60000
    }
  },
  "AUT": {
    "name": "Austria",
    "normalizedName": "austria",
    "iso3": "AUT",
    "population": {
      "year": 2024,
      "value": 9177982
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 534790720466.822
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.5834201904085
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5258693991.82582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "AZE": {
    "name": "Azerbaijan",
    "normalizedName": "azerbaijan",
    "iso3": "AZE",
    "population": {
      "year": 2024,
      "value": 10202830
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74315882352.9412
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.6119822379825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 3777088235.29412
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 82000
    }
  },
  "BHS": {
    "name": "Bahamas, The",
    "normalizedName": "bahamas the",
    "iso3": "BHS",
    "population": {
      "year": 2024,
      "value": 401283
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15832800000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.62558738820676
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "BHR": {
    "name": "Bahrain",
    "normalizedName": "bahrain",
    "iso3": "BHR",
    "population": {
      "year": 2024,
      "value": 1588670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 47109734308.5106
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.2903517348565
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1383973404.25532
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "BGD": {
    "name": "Bangladesh",
    "normalizedName": "bangladesh",
    "iso3": "BGD",
    "population": {
      "year": 2024,
      "value": 173562364
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 450119432068.852
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.0971743458877
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4034561892.72044
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 227000
    }
  },
  "BRB": {
    "name": "Barbados",
    "normalizedName": "barbados",
    "iso3": "BRB",
    "population": {
      "year": 2024,
      "value": 282467
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7498050000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.3572128753476
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "BLR": {
    "name": "Belarus",
    "normalizedName": "belarus",
    "iso3": "BLR",
    "population": {
      "year": 2024,
      "value": 9132629
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 75961865471.9129
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7081725380272
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1491391768.48364
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "BEL": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "BLZ": {
    "name": "Belize",
    "normalizedName": "belize",
    "iso3": "BLZ",
    "population": {
      "year": 2024,
      "value": 417072
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3203631800
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 14.5714201512027
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 30137800
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "BEN": {
    "name": "Benin",
    "normalizedName": "benin",
    "iso3": "BEN",
    "population": {
      "year": 2024,
      "value": 14462724
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 21482643706.4249
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3838276050023
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 154107719.732787
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "BMU": {
    "name": "Bermuda",
    "normalizedName": "bermuda",
    "iso3": "BMU",
    "population": {
      "year": 2024,
      "value": 64636
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 9233600000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 4.63917441657433
    }
  },
  "BTN": {
    "name": "Bhutan",
    "normalizedName": "bhutan",
    "iso3": "BTN",
    "population": {
      "year": 2024,
      "value": 791524
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 3012896789.24928
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 29.4044714570934
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 6000
    }
  },
  "BOL": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "BIH": {
    "name": "Bosnia and Herzegovina",
    "normalizedName": "bosnia and herzegovina",
    "iso3": "BIH",
    "population": {
      "year": 2024,
      "value": 3164253
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29613572022.8993
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4260971974355
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 215974868.507652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "BWA": {
    "name": "Botswana",
    "normalizedName": "botswana",
    "iso3": "BWA",
    "population": {
      "year": 2024,
      "value": 2521139
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19402063512.9066
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.3592759128261
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 567822651.448639
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "BRA": {
    "name": "Brazil",
    "normalizedName": "brazil",
    "iso3": "BRA",
    "population": {
      "year": 2024,
      "value": 211998573
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2185821648943.86
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9406935313888
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 20947723265.0291
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 762000
    }
  },
  "VGB": {
    "name": "British Virgin Islands",
    "normalizedName": "british virgin islands",
    "iso3": "VGB",
    "population": {
      "year": 2024,
      "value": 39471
    }
  },
  "BRN": {
    "name": "Brunei Darussalam",
    "normalizedName": "brunei darussalam",
    "iso3": "BRN",
    "population": {
      "year": 2024,
      "value": 462721
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15340808592.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 61.6755225796828
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 558608208.955224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "BGR": {
    "name": "Bulgaria",
    "normalizedName": "bulgaria",
    "iso3": "BGR",
    "population": {
      "year": 2024,
      "value": 6441421
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113343355779.985
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.1316956323365
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2329834254.14365
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "BFA": {
    "name": "Burkina Faso",
    "normalizedName": "burkina faso",
    "iso3": "BFA",
    "population": {
      "year": 2024,
      "value": 23548781
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 23124729853.0218
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5145073963928
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1023672220.14258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "BDI": {
    "name": "Burundi",
    "normalizedName": "burundi",
    "iso3": "BDI",
    "population": {
      "year": 2024,
      "value": 14047786
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3082433067.32634
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.6555373481347
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 171829784.578258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 31000
    }
  },
  "CPV": {
    "name": "Cabo Verde",
    "normalizedName": "cabo verde",
    "iso3": "CPV",
    "population": {
      "year": 2024,
      "value": 524877
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2725414150.72735
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6673986664263
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16827224.9254434
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "KHM": {
    "name": "Cambodia",
    "normalizedName": "cambodia",
    "iso3": "KHM",
    "population": {
      "year": 2024,
      "value": 17638801
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 46352647037.2406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 41.7506561774631
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 720543532.173392
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 191000
    }
  },
  "CMR": {
    "name": "Cameroon",
    "normalizedName": "cameroon",
    "iso3": "CMR",
    "population": {
      "year": 2024,
      "value": 29123744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53296694320.2057
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.2350957105105
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 534852005.33635
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 34000
    }
  },
  "CAN": {
    "name": "Canada",
    "normalizedName": "canada",
    "iso3": "CAN",
    "population": {
      "year": 2024,
      "value": 41288599
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2243636826633.76
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 25.3317475177596
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 29346897810.219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 72000
    }
  },
  "CSS": {
    "name": "Caribbean small states",
    "normalizedName": "caribbean small states",
    "iso3": "CSS",
    "population": {
      "year": 2024,
      "value": 4539060
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90344593407.0488
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.1434993408655
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "CYM": {
    "name": "Cayman Islands",
    "normalizedName": "cayman islands",
    "iso3": "CYM",
    "population": {
      "year": 2024,
      "value": 74457
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 7241244269.45972
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 7.84424780332668
    }
  },
  "CAF": {
    "name": "Central African Republic",
    "normalizedName": "central african republic",
    "iso3": "CAF",
    "population": {
      "year": 2024,
      "value": 5330690
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2751494281.06887
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0334561668613
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 71174969.9459274
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "CEB": {
    "name": "Central Europe and the Baltics",
    "normalizedName": "central europe and the baltics",
    "iso3": "CEB",
    "population": {
      "year": 2024,
      "value": 100061963
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2462005273603.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.0454530207636
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 71231210954.8914
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 525000
    }
  },
  "TCD": {
    "name": "Chad",
    "normalizedName": "chad",
    "iso3": "TCD",
    "population": {
      "year": 2024,
      "value": 20299123
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19518819751.283
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.6836279280408
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 557711240.140698
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 45000
    }
  },
  "CHI": {
    "name": "Channel Islands",
    "normalizedName": "channel islands",
    "iso3": "CHI",
    "population": {
      "year": 2024,
      "value": 168126
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 12507320838.3932
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 8.22051703911843
    }
  },
  "CHL": {
    "name": "Chile",
    "normalizedName": "chile",
    "iso3": "CHL",
    "population": {
      "year": 2024,
      "value": 19764771
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 330267137371.592
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.0858422756464
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5105441707.26122
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 114000
    }
  },
  "CHN": {
    "name": "China",
    "normalizedName": "china",
    "iso3": "CHN",
    "population": {
      "year": 2024,
      "value": 1408975000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18743803170827.2
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4756594453045
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 313658330217.176
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2535000
    }
  },
  "COL": {
    "name": "Colombia",
    "normalizedName": "colombia",
    "iso3": "COL",
    "population": {
      "year": 2024,
      "value": 52886363
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 418818154879.271
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0607806747001
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15096259111.9062
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 428000
    }
  },
  "COM": {
    "name": "Comoros",
    "normalizedName": "comoros",
    "iso3": "COM",
    "population": {
      "year": 2024,
      "value": 866628
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1440991455.45188
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.55716190941501
    }
  },
  "COD": {
    "name": "Congo, Dem. Rep.",
    "normalizedName": "congo dem rep",
    "iso3": "COD",
    "population": {
      "year": 2024,
      "value": 109276265
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 70962185790.7094
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.869084235537
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 899187778.403836
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 134000
    }
  },
  "COG": {
    "name": "Congo, Rep.",
    "normalizedName": "congo rep",
    "iso3": "COG",
    "population": {
      "year": 2024,
      "value": 6332961
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15719986076.6464
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 40.121557238814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 182044402.521739
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "CRI": {
    "name": "Costa Rica",
    "normalizedName": "costa rica",
    "iso3": "CRI",
    "population": {
      "year": 2024,
      "value": 5129910
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 95350423176.5962
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.7069225452506
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "CIV": {
    "name": "Cote d'Ivoire",
    "normalizedName": "cote divoire",
    "iso3": "CIV",
    "population": {
      "year": 2024,
      "value": 31934230
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 87113179149.284
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0438599104554
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 658353218.218127
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "HRV": {
    "name": "Croatia",
    "normalizedName": "croatia",
    "iso3": "HRV",
    "population": {
      "year": 2024,
      "value": 3866200
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 92983810328.9088
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.1915825783267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1629055602.0691
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "CUB": {
    "name": "Cuba",
    "normalizedName": "cuba",
    "iso3": "CUB",
    "population": {
      "year": 2024,
      "value": 10979783
    },
    "gdpCurrentUsd": {
      "year": 2020,
      "value": 107352000000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.8481550383595
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 128609126.95598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 76000
    }
  },
  "CUW": {
    "name": "Curacao",
    "normalizedName": "curacao",
    "iso3": "CUW",
    "population": {
      "year": 2024,
      "value": 155967
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3561178196.20713
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1862862941161
    }
  },
  "CYP": {
    "name": "Cyprus",
    "normalizedName": "cyprus",
    "iso3": "CYP",
    "population": {
      "year": 2024,
      "value": 1358282
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37634533331.8902
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.1357928688814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 598185755.607045
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "CZE": {
    "name": "Czechia",
    "normalizedName": "czechia",
    "iso3": "CZE",
    "population": {
      "year": 2024,
      "value": 10905028
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 347034062928.479
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.2098380644386
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6524946704.27873
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "DNK": {
    "name": "Denmark",
    "normalizedName": "denmark",
    "iso3": "DNK",
    "population": {
      "year": 2024,
      "value": 5976992
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 424524722037.047
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.1417253330521
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 9958899778.69112
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "DJI": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "DMA": {
    "name": "Dominica",
    "normalizedName": "dominica",
    "iso3": "DMA",
    "population": {
      "year": 2024,
      "value": 66205
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 688881481.481481
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.8759556554372
    }
  },
  "DOM": {
    "name": "Dominican Republic",
    "normalizedName": "dominican republic",
    "iso3": "DOM",
    "population": {
      "year": 2024,
      "value": 11427557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 124282245638.568
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.724388436827
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 980991970.499619
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "EAR": {
    "name": "Early-demographic dividend",
    "normalizedName": "early demographic dividend",
    "iso3": "EAR",
    "population": {
      "year": 2024,
      "value": 3552278604
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15808304487948.1
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.4003843575144
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 347317896826.461
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11028000
    }
  },
  "EAS": {
    "name": "East Asia & Pacific",
    "normalizedName": "east asia and pacific",
    "iso3": "EAS",
    "population": {
      "year": 2024,
      "value": 2388319494
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 32017179839273
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.1703069706237
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 518539647763.392
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7909000
    }
  },
  "EAP": {
    "name": "East Asia & Pacific (excluding high income)",
    "normalizedName": "east asia and pacific excluding high income",
    "iso3": "EAP",
    "population": {
      "year": 2024,
      "value": 2141122258
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22260810771875.1
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4067585951681
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 346781682154.725
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6761000
    }
  },
  "TEA": {
    "name": "East Asia & Pacific (IDA & IBRD countries)",
    "normalizedName": "east asia and pacific ida and ibrd countries",
    "iso3": "TEA",
    "population": {
      "year": 2024,
      "value": 2114653077
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22233362919728.4
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4005261441141
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 346781682154.725
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5292000
    }
  },
  "ECU": {
    "name": "Ecuador",
    "normalizedName": "ecuador",
    "iso3": "ECU",
    "population": {
      "year": 2024,
      "value": 18135478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 124676074700
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5126558399741
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2698000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "EGY": {
    "name": "Egypt, Arab Rep.",
    "normalizedName": "egypt arab rep",
    "iso3": "EGY",
    "population": {
      "year": 2024,
      "value": 116538258
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 389059911003.566
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.5624789967949
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2396211163.82267
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 836000
    }
  },
  "SLV": {
    "name": "El Salvador",
    "normalizedName": "el salvador",
    "iso3": "SLV",
    "population": {
      "year": 2024,
      "value": 6338193
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 35364960000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4383118205139
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 425200000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "GNQ": {
    "name": "Equatorial Guinea",
    "normalizedName": "equatorial guinea",
    "iso3": "GNQ",
    "population": {
      "year": 2024,
      "value": 1892516
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12765777677.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 45.7526505675476
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 113135237.554975
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "ERI": {
    "name": "Eritrea",
    "normalizedName": "eritrea",
    "iso3": "ERI",
    "population": {
      "year": 2024,
      "value": 3535603
    },
    "gdpCurrentUsd": {
      "year": 2011,
      "value": 2065001626.01626
    },
    "industryShareOfGdp": {
      "year": 2009,
      "value": 21.8193391437224
    },
    "militaryExpenditureUsd": {
      "year": 2003,
      "value": 181583668.998912
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 202000
    }
  },
  "EST": {
    "name": "Estonia",
    "normalizedName": "estonia",
    "iso3": "EST",
    "population": {
      "year": 2024,
      "value": 1372341
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43130419829.35
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.148164473251
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1441919732.77431
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "SWZ": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "ETH": {
    "name": "Ethiopia",
    "normalizedName": "ethiopia",
    "iso3": "ETH",
    "population": {
      "year": 2024,
      "value": 132059767
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 149740297952.986
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.3549716564031
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 921665263.86463
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 138000
    }
  },
  "EMU": {
    "name": "Euro area",
    "normalizedName": "euro area",
    "iso3": "EMU",
    "population": {
      "year": 2024,
      "value": 351161936
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16485444160371
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.7420971601577
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 286199183662.139
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1456000
    }
  },
  "ECS": {
    "name": "Europe & Central Asia",
    "normalizedName": "europe and central asia",
    "iso3": "ECS",
    "population": {
      "year": 2024,
      "value": 928263208
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29291828957768.8
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.9337441546898
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 719051892986.165
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5005000
    }
  },
  "ECA": {
    "name": "Europe & Central Asia (excluding high income)",
    "normalizedName": "europe and central asia excluding high income",
    "iso3": "ECA",
    "population": {
      "year": 2024,
      "value": 250281521
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2451180144505.47
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.6498664572621
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 102768765248.405
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1442000
    }
  },
  "TEC": {
    "name": "Europe & Central Asia (IDA & IBRD countries)",
    "normalizedName": "europe and central asia ida and ibrd countries",
    "iso3": "TEC",
    "population": {
      "year": 2024,
      "value": 459734030
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6131674441421.64
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.879321081441
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 302411388491.793
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3270000
    }
  },
  "EUU": {
    "name": "European Union",
    "normalizedName": "european union",
    "iso3": "EUU",
    "population": {
      "year": 2024,
      "value": 450228188
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19497115588443.6
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.2723760079881
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 368504310504.385
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1913000
    }
  },
  "FRO": {
    "name": "Faroe Islands",
    "normalizedName": "faroe islands",
    "iso3": "FRO",
    "population": {
      "year": 2024,
      "value": 54681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4052937169.76536
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.2998185585605
    }
  },
  "FJI": {
    "name": "Fiji",
    "normalizedName": "fiji",
    "iso3": "FJI",
    "population": {
      "year": 2024,
      "value": 928784
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5968125909.27126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4638965835642
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 77638335.6893706
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "FIN": {
    "name": "Finland",
    "normalizedName": "finland",
    "iso3": "FIN",
    "population": {
      "year": 2024,
      "value": 5619911
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 298696961297.656
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7842138257665
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6987848067.30834
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "FCS": {
    "name": "Fragile and conflict affected situations",
    "normalizedName": "fragile and conflict affected situations",
    "iso3": "FCS",
    "population": {
      "year": 2024,
      "value": 1081767572
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1652895518697.74
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 86326624274.3414
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3292000
    }
  },
  "FRA": {
    "name": "France",
    "normalizedName": "france",
    "iso3": "FRA",
    "population": {
      "year": 2024,
      "value": 68551653
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3160442622465.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.2101481972036
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64675015306.1997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 304000
    }
  },
  "PYF": {
    "name": "French Polynesia",
    "normalizedName": "french polynesia",
    "iso3": "PYF",
    "population": {
      "year": 2024,
      "value": 281807
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6323716355.05009
    },
    "industryShareOfGdp": {
      "year": 2020,
      "value": 10.646123379638
    }
  },
  "GAB": {
    "name": "Gabon",
    "normalizedName": "gabon",
    "iso3": "GAB",
    "population": {
      "year": 2024,
      "value": 2538952
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 20895684425.6752
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 52.9002411654134
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 319095920.726509
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "GMB": {
    "name": "Gambia, The",
    "normalizedName": "gambia the",
    "iso3": "GMB",
    "population": {
      "year": 2024,
      "value": 2759988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2404888749.21907
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.3332836096686
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 14433677.7042713
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "GEO": {
    "name": "Georgia",
    "normalizedName": "georgia",
    "iso3": "GEO",
    "population": {
      "year": 2024,
      "value": 3699557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 34189423544.9955
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.5837398345335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 615864045.59285
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 26000
    }
  },
  "DEU": {
    "name": "Germany",
    "normalizedName": "germany",
    "iso3": "DEU",
    "population": {
      "year": 2024,
      "value": 83516593
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4685592577804.69
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6229541900267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 88458476389.5109
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 183000
    }
  },
  "GHA": {
    "name": "Ghana",
    "normalizedName": "ghana",
    "iso3": "GHA",
    "population": {
      "year": 2024,
      "value": 34427414
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 82308110386.4641
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.519769781916
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 268736705.433852
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "GIB": {
    "name": "Gibraltar",
    "normalizedName": "gibraltar",
    "iso3": "GIB",
    "population": {
      "year": 2024,
      "value": 39329
    }
  },
  "GRC": {
    "name": "Greece",
    "normalizedName": "greece",
    "iso3": "GRC",
    "population": {
      "year": 2024,
      "value": 10405134
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 256238371778.118
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 14.9985220031197
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8021963044.4518
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 147000
    }
  },
  "GRL": {
    "name": "Greenland",
    "normalizedName": "greenland",
    "iso3": "GRL",
    "population": {
      "year": 2024,
      "value": 56836
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 3326543974.39193
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 18.4467840952227
    }
  },
  "GRD": {
    "name": "Grenada",
    "normalizedName": "grenada",
    "iso3": "GRD",
    "population": {
      "year": 2024,
      "value": 117207
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1371918518.51852
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.162330124346
    }
  },
  "GUM": {
    "name": "Guam",
    "normalizedName": "guam",
    "iso3": "GUM",
    "population": {
      "year": 2024,
      "value": 167777
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 6910000000
    }
  },
  "GTM": {
    "name": "Guatemala",
    "normalizedName": "guatemala",
    "iso3": "GTM",
    "population": {
      "year": 2024,
      "value": 18406359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113199581158.203
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.7347298279081
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 415185334.034068
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 43000
    }
  },
  "GIN": {
    "name": "Guinea",
    "normalizedName": "guinea",
    "iso3": "GIN",
    "population": {
      "year": 2024,
      "value": 14754785
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25008678293.4084
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1163848517075
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 562455950.499682
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "GNB": {
    "name": "Guinea-Bissau",
    "normalizedName": "guinea bissau",
    "iso3": "GNB",
    "population": {
      "year": 2024,
      "value": 2201352
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2218393804.54798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.6143788633346
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 25292392.1705683
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "GUY": {
    "name": "Guyana",
    "normalizedName": "guyana",
    "iso3": "GUY",
    "population": {
      "year": 2024,
      "value": 831087
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24662709832.1343
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 76.0337794804727
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201841558.938087
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "HTI": {
    "name": "Haiti",
    "normalizedName": "haiti",
    "iso3": "HTI",
    "population": {
      "year": 2024,
      "value": 11772557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25224154990.7946
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.3589256118432
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 19751091.2623219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "HPC": {
    "name": "Heavily indebted poor countries (HIPC)",
    "normalizedName": "heavily indebted poor countries hipc",
    "iso3": "HPC",
    "population": {
      "year": 2024,
      "value": 941413026
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1145111349262.57
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.5724499367574
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 13443993258.2142
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1411000
    }
  },
  "HND": {
    "name": "Honduras",
    "normalizedName": "honduras",
    "iso3": "HND",
    "population": {
      "year": 2024,
      "value": 10825703
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37093565854.0437
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.1259397552196
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 581271651.183095
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "HKG": {
    "name": "Hong Kong SAR, China",
    "normalizedName": "hong kong sar china",
    "iso3": "HKG",
    "population": {
      "year": 2024,
      "value": 7524100
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 406863396487.342
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 6.19613151610629
    }
  },
  "HUN": {
    "name": "Hungary",
    "normalizedName": "hungary",
    "iso3": "HUN",
    "population": {
      "year": 2024,
      "value": 9562065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 222722738925.641
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.693891331248
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4734698455.68824
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 46000
    }
  },
  "IBD": {
    "name": "IBRD only",
    "normalizedName": "ibrd only",
    "iso3": "IBD",
    "population": {
      "year": 2024,
      "value": 4979421568
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 40930410371533.4
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.1223319804589
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 854403816848.236
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16353000
    }
  },
  "ISL": {
    "name": "Iceland",
    "normalizedName": "iceland",
    "iso3": "ISL",
    "population": {
      "year": 2024,
      "value": 386506
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 33255181468.9382
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0940830059377
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "IBT": {
    "name": "IDA & IBRD total",
    "normalizedName": "ida and ibrd total",
    "iso3": "IBT",
    "population": {
      "year": 2024,
      "value": 6926222113
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43823204664493.9
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.6934790233352
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 894638689950.658
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20871000
    }
  },
  "IDB": {
    "name": "IDA blend",
    "normalizedName": "ida blend",
    "iso3": "IDB",
    "population": {
      "year": 2024,
      "value": 676957651
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1117411942661.72
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.1473560382595
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 14345870416.2064
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1397000
    }
  },
  "IDX": {
    "name": "IDA only",
    "normalizedName": "ida only",
    "iso3": "IDX",
    "population": {
      "year": 2024,
      "value": 1269842894
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1775382350298.79
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.3695548629941
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 25889002686.216
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3121000
    }
  },
  "IDA": {
    "name": "IDA total",
    "normalizedName": "ida total",
    "iso3": "IDA",
    "population": {
      "year": 2024,
      "value": 1946800545
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2892794292960.5
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5817586657965
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 40234873102.4224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4518000
    }
  },
  "IND": {
    "name": "India",
    "normalizedName": "india",
    "iso3": "IND",
    "population": {
      "year": 2024,
      "value": 1450935791
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3909891533858.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.6285041297852
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 86125976248.5524
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3068000
    }
  },
  "IDN": {
    "name": "Indonesia",
    "normalizedName": "indonesia",
    "iso3": "IDN",
    "population": {
      "year": 2024,
      "value": 283487931
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1396300098190.97
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.3184857249869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 11042843809.9082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 676000
    }
  },
  "IRN": {
    "name": "Iran, Islamic Rep.",
    "normalizedName": "iran islamic rep",
    "iso3": "IRN",
    "population": {
      "year": 2024,
      "value": 91567738
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 475252089215.416
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.0697232843721
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7891903306.81818
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 650000
    }
  },
  "IRQ": {
    "name": "Iraq",
    "normalizedName": "iraq",
    "iso3": "IRQ",
    "population": {
      "year": 2024,
      "value": 46042015
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 279641257615.385
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 51.5717701751509
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6178546529.67549
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 459000
    }
  },
  "IRL": {
    "name": "Ireland",
    "normalizedName": "ireland",
    "iso3": "IRL",
    "population": {
      "year": 2024,
      "value": 5395790
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 609157459747.205
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.6325795420542
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1330503579.37914
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "IMN": {
    "name": "Isle of Man",
    "normalizedName": "isle of man",
    "iso3": "IMN",
    "population": {
      "year": 2024,
      "value": 84160
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 7431257410.92713
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 6.93646402700019
    }
  },
  "ISR": {
    "name": "Israel",
    "normalizedName": "israel",
    "iso3": "ISR",
    "population": {
      "year": 2024,
      "value": 9974400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 540379921261.681
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3458552066585
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46505298369.3376
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 178000
    }
  },
  "ITA": {
    "name": "Italy",
    "normalizedName": "italy",
    "iso3": "ITA",
    "population": {
      "year": 2024,
      "value": 58952704
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2380825077243.59
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.3316588315233
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 37964578316.9022
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 338000
    }
  },
  "JAM": {
    "name": "Jamaica",
    "normalizedName": "jamaica",
    "iso3": "JAM",
    "population": {
      "year": 2024,
      "value": 2839175
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22014397089.7689
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4757796489003
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 262511269.974231
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "JPN": {
    "name": "Japan",
    "normalizedName": "japan",
    "iso3": "JPN",
    "population": {
      "year": 2024,
      "value": 123975371
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4027597523550.58
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 28.6021835997719
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 55273904316.7083
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 261000
    }
  },
  "JOR": {
    "name": "Jordan",
    "normalizedName": "jordan",
    "iso3": "JOR",
    "population": {
      "year": 2024,
      "value": 11552876
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53352289577.4648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1350172397528
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2560281690.14085
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 116000
    }
  },
  "KAZ": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "KEN": {
    "name": "Kenya",
    "normalizedName": "kenya",
    "iso3": "KEN",
    "population": {
      "year": 2024,
      "value": 56432944
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 120339557905.932
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4676669412723
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1231306436.54642
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "KIR": {
    "name": "Kiribati",
    "normalizedName": "kiribati",
    "iso3": "KIR",
    "population": {
      "year": 2024,
      "value": 134518
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 307862564.489711
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 11.4550652843384
    }
  },
  "PRK": {
    "name": "Korea, Dem. People's Rep.",
    "normalizedName": "korea dem peoples rep",
    "iso3": "PRK",
    "population": {
      "year": 2024,
      "value": 26498823
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1604444444.44444
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1469000
    }
  },
  "KOR": {
    "name": "Korea, Rep.",
    "normalizedName": "korea rep",
    "iso3": "KOR",
    "population": {
      "year": 2024,
      "value": 51751065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1875388209406.8
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9025438024037
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 47571318596.7228
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 569000
    }
  },
  "XKX": {
    "name": "Kosovo",
    "normalizedName": "kosovo",
    "iso3": "XKX",
    "population": {
      "year": 2024,
      "value": 1594353
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11197246322.588
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.8029423102749
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 165554668.553169
    }
  },
  "KWT": {
    "name": "Kuwait",
    "normalizedName": "kuwait",
    "iso3": "KWT",
    "population": {
      "year": 2024,
      "value": 4897263
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160227273053.334
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 57.1268652520388
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7792925565.71038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "KGZ": {
    "name": "Kyrgyz Republic",
    "normalizedName": "kyrgyz republic",
    "iso3": "KGZ",
    "population": {
      "year": 2024,
      "value": 7221868
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17478259659.2625
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7426957796029
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 473046660.875227
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "LAO": {
    "name": "Lao PDR",
    "normalizedName": "lao pdr",
    "iso3": "LAO",
    "population": {
      "year": 2024,
      "value": 7769819
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16502933121.3379
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0463781785597
    },
    "militaryExpenditureUsd": {
      "year": 2013,
      "value": 22677713.1196136
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 129000
    }
  },
  "LTE": {
    "name": "Late-demographic dividend",
    "normalizedName": "late demographic dividend",
    "iso3": "LTE",
    "population": {
      "year": 2024,
      "value": 2328628339
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29979152245112.6
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.1113217614521
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 604822247047.929
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9498000
    }
  },
  "LCN": {
    "name": "Latin America & Caribbean",
    "normalizedName": "latin america and caribbean",
    "iso3": "LCN",
    "population": {
      "year": 2024,
      "value": 662186388
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7110323254687.35
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.3256460779393
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 73379302038.4736
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2740000
    }
  },
  "LAC": {
    "name": "Latin America & Caribbean (excluding high income)",
    "normalizedName": "latin america and caribbean excluding high income",
    "iso3": "LAC",
    "population": {
      "year": 2024,
      "value": 594158638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6168787362595.33
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.9165369527241
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 66100709502.6675
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2212000
    }
  },
  "TLA": {
    "name": "Latin America & the Caribbean (IDA & IBRD countries)",
    "normalizedName": "latin america and the caribbean ida and ibrd countries",
    "iso3": "TLA",
    "population": {
      "year": 2024,
      "value": 647003746
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6776899040059.78
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.3604728768101
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 73379302038.4736
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2662000
    }
  },
  "LVA": {
    "name": "Latvia",
    "normalizedName": "latvia",
    "iso3": "LVA",
    "population": {
      "year": 2024,
      "value": 1866124
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43684254432.3609
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.4909914229206
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1425694079.36724
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "LDC": {
    "name": "Least developed countries: UN classification",
    "normalizedName": "least developed countries un classification",
    "iso3": "LDC",
    "population": {
      "year": 2024,
      "value": 1187777591
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1536272727812.71
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.5745960090567
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23482032412.3724
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2562000
    }
  },
  "LBN": {
    "name": "Lebanon",
    "normalizedName": "lebanon",
    "iso3": "LBN",
    "population": {
      "year": 2024,
      "value": 5805962
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 20078620356.9931
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 2.0863020184691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 635471571.906355
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 80000
    }
  },
  "LSO": {
    "name": "Lesotho",
    "normalizedName": "lesotho",
    "iso3": "LSO",
    "population": {
      "year": 2024,
      "value": 2337423
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2271759454.51107
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.9373582742703
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36295976.9958149
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "LBR": {
    "name": "Liberia",
    "normalizedName": "liberia",
    "iso3": "LBR",
    "population": {
      "year": 2024,
      "value": 5612817
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4779300900
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.652179108455
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 33825000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "LBY": {
    "name": "Libya",
    "normalizedName": "libya",
    "iso3": "LBY",
    "population": {
      "year": 2024,
      "value": 7381023
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 48487151215.345
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 73.4971404182672
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 1573682777.31469
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "LIE": {
    "name": "Liechtenstein",
    "normalizedName": "liechtenstein",
    "iso3": "LIE",
    "population": {
      "year": 2024,
      "value": 40450
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 8239379403.22096
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 39.1138727542888
    }
  },
  "LTU": {
    "name": "Lithuania",
    "normalizedName": "lithuania",
    "iso3": "LTU",
    "population": {
      "year": 2024,
      "value": 2888278
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 84869215513.3648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.394637462385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2627474141.71702
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "LMY": {
    "name": "Low & middle income",
    "normalizedName": "low and middle income",
    "iso3": "LMY",
    "population": {
      "year": 2024,
      "value": 6563501708
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 39397098753614.4
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.211878676148
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 686768948037.908
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19924000
    }
  },
  "LUX": {
    "name": "Luxembourg",
    "normalizedName": "luxembourg",
    "iso3": "LUX",
    "population": {
      "year": 2024,
      "value": 677012
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 93279851863.4062
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.65986766346083
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 871643141.196422
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "MAC": {
    "name": "Macao SAR, China",
    "normalizedName": "macao sar china",
    "iso3": "MAC",
    "population": {
      "year": 2024,
      "value": 687000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49467258923.3244
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 5.43429807775942
    }
  },
  "MDG": {
    "name": "Madagascar",
    "normalizedName": "madagascar",
    "iso3": "MDG",
    "population": {
      "year": 2024,
      "value": 31964956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17420501490.1231
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7896189214419
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 121634246.7323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "MWI": {
    "name": "Malawi",
    "normalizedName": "malawi",
    "iso3": "MWI",
    "population": {
      "year": 2024,
      "value": 21655286
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11316411329.4619
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.0687636556069
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 117589994.544906
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "MYS": {
    "name": "Malaysia",
    "normalizedName": "malaysia",
    "iso3": "MYS",
    "population": {
      "year": 2024,
      "value": 35557673
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 422227005428.688
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9733732564335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4312858466.81122
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 136000
    }
  },
  "MDV": {
    "name": "Maldives",
    "normalizedName": "maldives",
    "iso3": "MDV",
    "population": {
      "year": 2024,
      "value": 527799
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7061608267.25451
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.19750765842896
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 5000
    }
  },
  "MLI": {
    "name": "Mali",
    "normalizedName": "mali",
    "iso3": "MLI",
    "population": {
      "year": 2024,
      "value": 24478595
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 26794747239.8805
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.4585096624927
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 929278520.861402
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "MLT": {
    "name": "Malta",
    "normalizedName": "malta",
    "iso3": "MLT",
    "population": {
      "year": 2024,
      "value": 568847
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24971574502.4475
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6647509488158
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 109254896.361343
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "MHL": {
    "name": "Marshall Islands",
    "normalizedName": "marshall islands",
    "iso3": "MHL",
    "population": {
      "year": 2024,
      "value": 37548
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 290108489.990234
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.1762033498926
    }
  },
  "MRT": {
    "name": "Mauritania",
    "normalizedName": "mauritania",
    "iso3": "MRT",
    "population": {
      "year": 2024,
      "value": 5169395
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10908045686.8808
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.5052071100395
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 260059017.269229
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "MUS": {
    "name": "Mauritius",
    "normalizedName": "mauritius",
    "iso3": "MUS",
    "population": {
      "year": 2024,
      "value": 1245779
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14937861786.17
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.7933931023342
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23009853.3257139
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "MEX": {
    "name": "Mexico",
    "normalizedName": "mexico",
    "iso3": "MEX",
    "population": {
      "year": 2024,
      "value": 130861007
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1856365616165.94
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.7777432689428
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16726425452.0934
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 341000
    }
  },
  "FSM": {
    "name": "Micronesia, Fed. Sts.",
    "normalizedName": "micronesia fed sts",
    "iso3": "FSM",
    "population": {
      "year": 2024,
      "value": 113160
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 471425099.488675
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 4.99334889583356
    }
  },
  "MEA": {
    "name": "Middle East, North Africa, Afghanistan & Pakistan",
    "normalizedName": "middle east north africa afghanistan and pakistan",
    "iso3": "MEA",
    "population": {
      "year": 2024,
      "value": 813146136
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5094721946852.29
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.8192384548217
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 200581632627.306
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4829000
    }
  },
  "MNA": {
    "name": "Middle East, North Africa, Afghanistan & Pakistan (excluding high income)",
    "normalizedName": "middle east north africa afghanistan and pakistan excluding high income",
    "iso3": "MNA",
    "population": {
      "year": 2024,
      "value": 741690916
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2203604227426.38
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.1942269601177
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 58471217236.028
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4191000
    }
  },
  "TMN": {
    "name": "Middle East, North Africa, Afghanistan & Pakistan (IDA & IBRD)",
    "normalizedName": "middle east north africa afghanistan and pakistan ida and ibrd",
    "iso3": "TMN",
    "population": {
      "year": 2024,
      "value": 736401764
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2189893127426.38
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.2740041526689
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 58471217236.028
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4191000
    }
  },
  "MIC": {
    "name": "Middle income",
    "normalizedName": "middle income",
    "iso3": "MIC",
    "population": {
      "year": 2024,
      "value": 5938893610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 38925709373017.6
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.2908796498533
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 678188056514.495
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17128000
    }
  },
  "MDA": {
    "name": "Moldova",
    "normalizedName": "moldova",
    "iso3": "MDA",
    "population": {
      "year": 2024,
      "value": 2402306
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18200340853.6517
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7804760610209
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 110725502.000124
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "MCO": {
    "name": "Monaco",
    "normalizedName": "monaco",
    "iso3": "MCO",
    "population": {
      "year": 2024,
      "value": 38631
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11125783372.4794
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7969646852807
    }
  },
  "MNG": {
    "name": "Mongolia",
    "normalizedName": "mongolia",
    "iso3": "MNG",
    "population": {
      "year": 2024,
      "value": 3524788
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 23794540024.5132
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 38.1408816723984
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 180843441.375323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 18000
    }
  },
  "MNE": {
    "name": "Montenegro",
    "normalizedName": "montenegro",
    "iso3": "MNE",
    "population": {
      "year": 2024,
      "value": 623525
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 8270016670.86774
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1791547564628
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 150033208.503973
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "MAR": {
    "name": "Morocco",
    "normalizedName": "morocco",
    "iso3": "MAR",
    "population": {
      "year": 2024,
      "value": 38081173
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160610994054.734
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6379794827026
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5517924399.23385
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 246000
    }
  },
  "MOZ": {
    "name": "Mozambique",
    "normalizedName": "mozambique",
    "iso3": "MOZ",
    "population": {
      "year": 2024,
      "value": 34631766
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22745341305.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.9003012294797
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 450448587.393598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "MMR": {
    "name": "Myanmar",
    "normalizedName": "myanmar",
    "iso3": "MMR",
    "population": {
      "year": 2024,
      "value": 54500091
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74068349523.8095
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.8123706470066
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5011272415.12673
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 463000
    }
  },
  "NAM": {
    "name": "Namibia",
    "normalizedName": "namibia",
    "iso3": "NAM",
    "population": {
      "year": 2024,
      "value": 3030131
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13372354511.716
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.8634821730246
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 362392304.29255
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "NRU": {
    "name": "Nauru",
    "normalizedName": "nauru",
    "iso3": "NRU",
    "population": {
      "year": 2024,
      "value": 11947
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 162588620.632234
    }
  },
  "NPL": {
    "name": "Nepal",
    "normalizedName": "nepal",
    "iso3": "NPL",
    "population": {
      "year": 2024,
      "value": 29651054
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 42914268286.7109
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.4245020172191
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 426517834.461529
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 112000
    }
  },
  "NLD": {
    "name": "Netherlands",
    "normalizedName": "netherlands",
    "iso3": "NLD",
    "population": {
      "year": 2024,
      "value": 17993485
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1214927698572.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5234908357454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23179211260.1708
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "NCL": {
    "name": "New Caledonia",
    "normalizedName": "new caledonia",
    "iso3": "NCL",
    "population": {
      "year": 2024,
      "value": 292639
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 8548919387.12607
    },
    "industryShareOfGdp": {
      "year": 2019,
      "value": 22.3267326732673
    }
  },
  "NZL": {
    "name": "New Zealand",
    "normalizedName": "new zealand",
    "iso3": "NZL",
    "population": {
      "year": 2024,
      "value": 5287500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 260172385097.616
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 19.6044449752619
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2998527517.58211
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "NIC": {
    "name": "Nicaragua",
    "normalizedName": "nicaragua",
    "iso3": "NIC",
    "population": {
      "year": 2024,
      "value": 6916140
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19693982967.5926
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.5567949801144
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 105264016.309888
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "NER": {
    "name": "Niger",
    "normalizedName": "niger",
    "iso3": "NER",
    "population": {
      "year": 2024,
      "value": 27032412
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19876128485.7857
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5682015922691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 435880522.487372
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "NGA": {
    "name": "Nigeria",
    "normalizedName": "nigeria",
    "iso3": "NGA",
    "population": {
      "year": 2024,
      "value": 232679478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 252261880141.151
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.1967486361818
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1133303623.27648
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 223000
    }
  },
  "NAC": {
    "name": "North America",
    "normalizedName": "north america",
    "iso3": "NAC",
    "population": {
      "year": 2024,
      "value": 381464223
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 31003826557365
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 18.475272284549
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1026655897810.22
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1467000
    }
  },
  "MKD": {
    "name": "North Macedonia",
    "normalizedName": "north macedonia",
    "iso3": "MKD",
    "population": {
      "year": 2024,
      "value": 1824359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16951682245.4202
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0675864525462
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 353684979.985732
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "MNP": {
    "name": "Northern Mariana Islands",
    "normalizedName": "northern mariana islands",
    "iso3": "MNP",
    "population": {
      "year": 2024,
      "value": 44278
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 1096000000
    }
  },
  "NOR": {
    "name": "Norway",
    "normalizedName": "norway",
    "iso3": "NOR",
    "population": {
      "year": 2024,
      "value": 5572279
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 483592648313.301
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9541773996335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10435320375.7091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "OED": {
    "name": "OECD members",
    "normalizedName": "oecd members",
    "iso3": "OED",
    "population": {
      "year": 2024,
      "value": 1396877448
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 67500141717526.4
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 21.8932359142346
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1728774428175.99
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5861000
    }
  },
  "OMN": {
    "name": "Oman",
    "normalizedName": "oman",
    "iso3": "OMN",
    "population": {
      "year": 2024,
      "value": 5281538
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 107137198769.386
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 54.1653226231175
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5988296488.94668
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "OSS": {
    "name": "Other small states",
    "normalizedName": "other small states",
    "iso3": "OSS",
    "population": {
      "year": 2024,
      "value": 12931878
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 208127281931.64
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.7441812404393
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 3050755014.75301
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 61000
    }
  },
  "PSS": {
    "name": "Pacific island small states",
    "normalizedName": "pacific island small states",
    "iso3": "PSS",
    "population": {
      "year": 2024,
      "value": 2722467
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12124739862.5303
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.136580872645
    }
  },
  "PAK": {
    "name": "Pakistan",
    "normalizedName": "pakistan",
    "iso3": "PAK",
    "population": {
      "year": 2024,
      "value": 251269164
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 371570000121.266
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.2457551236068
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10165952756.2448
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 943000
    }
  },
  "PLW": {
    "name": "Palau",
    "normalizedName": "palau",
    "iso3": "PLW",
    "population": {
      "year": 2024,
      "value": 17695
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 276733062.744141
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 10.0673824813859
    }
  },
  "PAN": {
    "name": "Panama",
    "normalizedName": "panama",
    "iso3": "PAN",
    "population": {
      "year": 2024,
      "value": 4515577
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 86523959131.7472
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035525177363
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "PNG": {
    "name": "Papua New Guinea",
    "normalizedName": "papua new guinea",
    "iso3": "PNG",
    "population": {
      "year": 2024,
      "value": 10576502
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 31800428265.5246
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 36.2878065224517
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91005056.1232259
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "PRY": {
    "name": "Paraguay",
    "normalizedName": "paraguay",
    "iso3": "PRY",
    "population": {
      "year": 2024,
      "value": 6929153
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 44458118397.4445
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.4816951610773
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 413971348.08491
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 29000
    }
  },
  "PER": {
    "name": "Peru",
    "normalizedName": "peru",
    "iso3": "PER",
    "population": {
      "year": 2024,
      "value": 34217848
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 289221969062.941
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9723838777869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2565268613.71996
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "PHL": {
    "name": "Philippines",
    "normalizedName": "philippines",
    "iso3": "PHL",
    "population": {
      "year": 2024,
      "value": 115843670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 461617509782.355
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.6939779931321
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6117535232.86185
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 157000
    }
  },
  "POL": {
    "name": "Poland",
    "normalizedName": "poland",
    "iso3": "POL",
    "population": {
      "year": 2024,
      "value": 36559233
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 917767106146.761
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.2480779716168
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 38000728652.37
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 189000
    }
  },
  "PRT": {
    "name": "Portugal",
    "normalizedName": "portugal",
    "iso3": "PRT",
    "population": {
      "year": 2024,
      "value": 10694681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 313271185085.102
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.6896910617551
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4641618584.64707
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 52000
    }
  },
  "PST": {
    "name": "Post-demographic dividend",
    "normalizedName": "post demographic dividend",
    "iso3": "PST",
    "population": {
      "year": 2024,
      "value": 1128377826
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 62787810951925.4
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 21.1561591061485
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1660855724435.86
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4708000
    }
  },
  "PRE": {
    "name": "Pre-demographic dividend",
    "normalizedName": "pre demographic dividend",
    "iso3": "PRE",
    "population": {
      "year": 2024,
      "value": 1105951788
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1510802883684.15
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.2611122535581
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 22167041478.3118
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1991000
    }
  },
  "PRI": {
    "name": "Puerto Rico (US)",
    "normalizedName": "puerto rico us",
    "iso3": "PRI",
    "population": {
      "year": 2024,
      "value": 3203295
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 126029527033.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 47.1610117080772
    }
  },
  "QAT": {
    "name": "Qatar",
    "normalizedName": "qatar",
    "iso3": "QAT",
    "population": {
      "year": 2024,
      "value": 2857822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 219162637362.637
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 58.236268915653
    },
    "militaryExpenditureUsd": {
      "year": 2022,
      "value": 15412087912.0879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "ROU": {
    "name": "Romania",
    "normalizedName": "romania",
    "iso3": "ROU",
    "population": {
      "year": 2024,
      "value": 19051804
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 382564217988.866
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2544803034454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8715729594.3219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 128000
    }
  },
  "RUS": {
    "name": "Russian Federation",
    "normalizedName": "russian federation",
    "iso3": "RUS",
    "population": {
      "year": 2024,
      "value": 143533851
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2173835806671.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7201326538798
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 148967275140.483
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1454000
    }
  },
  "RWA": {
    "name": "Rwanda",
    "normalizedName": "rwanda",
    "iso3": "RWA",
    "population": {
      "year": 2024,
      "value": 14256567
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14251642235.0968
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9658580178961
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 175924380.585353
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 35000
    }
  },
  "WSM": {
    "name": "Samoa",
    "normalizedName": "samoa",
    "iso3": "WSM",
    "population": {
      "year": 2024,
      "value": 218019
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1175749785.65113
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.5838860006744
    }
  },
  "SMR": {
    "name": "San Marino",
    "normalizedName": "san marino",
    "iso3": "SMR",
    "population": {
      "year": 2024,
      "value": 33977
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 2027527227.831
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 35.7653533988989
    }
  },
  "STP": {
    "name": "Sao Tome and Principe",
    "normalizedName": "sao tome and principe",
    "iso3": "STP",
    "population": {
      "year": 2024,
      "value": 235536
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 822154621.088897
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 2.83446203881425
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 1000
    }
  },
  "SAU": {
    "name": "Saudi Arabia",
    "normalizedName": "saudi arabia",
    "iso3": "SAU",
    "population": {
      "year": 2024,
      "value": 35300280
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1239804533333.33
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.9344380522779
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 80330666666.6667
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 282000
    }
  },
  "SEN": {
    "name": "Senegal",
    "normalizedName": "senegal",
    "iso3": "SEN",
    "population": {
      "year": 2024,
      "value": 18501984
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 32808056600.9436
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.0130798228271
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 514941285.308382
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "SRB": {
    "name": "Serbia",
    "normalizedName": "serbia",
    "iso3": "SRB",
    "population": {
      "year": 2024,
      "value": 6586476
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90097765959.1114
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0721503113166
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2322830101.6066
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 32000
    }
  },
  "SYC": {
    "name": "Seychelles",
    "normalizedName": "seychelles",
    "iso3": "SYC",
    "population": {
      "year": 2024,
      "value": 121354
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2167239562.46013
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.2929752814172
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 26860869.6918082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "SLE": {
    "name": "Sierra Leone",
    "normalizedName": "sierra leone",
    "iso3": "SLE",
    "population": {
      "year": 2024,
      "value": 8642022
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6971127235.3123
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5643098606236
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36447048.8625476
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "SGP": {
    "name": "Singapore",
    "normalizedName": "singapore",
    "iso3": "SGP",
    "population": {
      "year": 2024,
      "value": 6036860
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 547386645891.847
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.3773151202135
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15061025802.2031
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 59000
    }
  },
  "SXM": {
    "name": "Sint Maarten (Dutch part)",
    "normalizedName": "sint maarten dutch part",
    "iso3": "SXM",
    "population": {
      "year": 2024,
      "value": 43350
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1797836665.95136
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 6.02852472331512
    }
  },
  "SVK": {
    "name": "Slovak Republic",
    "normalizedName": "slovak republic",
    "iso3": "SVK",
    "population": {
      "year": 2024,
      "value": 5422069
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 140934076532.375
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.9374799550748
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2849224738.28021
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 18000
    }
  },
  "SVN": {
    "name": "Slovenia",
    "normalizedName": "slovenia",
    "iso3": "SVN",
    "population": {
      "year": 2024,
      "value": 2127400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 72972015197.3859
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0665685208903
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 951904999.881012
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "SST": {
    "name": "Small states",
    "normalizedName": "small states",
    "iso3": "SST",
    "population": {
      "year": 2024,
      "value": 20193405
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 310642066645.913
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.6243590812621
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 1792563515.43765
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 80000
    }
  },
  "SLB": {
    "name": "Solomon Islands",
    "normalizedName": "solomon islands",
    "iso3": "SLB",
    "population": {
      "year": 2024,
      "value": 819198
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1583964703.75061
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.3726706460022
    }
  },
  "SOM": {
    "name": "Somalia, Fed. Rep.",
    "normalizedName": "somalia fed rep",
    "iso3": "SOM",
    "population": {
      "year": 2024,
      "value": 19009151
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11967000000
    },
    "industryShareOfGdp": {
      "year": 1986,
      "value": 9.65642836480582
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201854000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 14000
    }
  },
  "ZAF": {
    "name": "South Africa",
    "normalizedName": "south africa",
    "iso3": "ZAF",
    "population": {
      "year": 2024,
      "value": 64007187
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 401144998373.585
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.3105308888817
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2835956043.23652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 89000
    }
  },
  "SAS": {
    "name": "South Asia",
    "normalizedName": "south asia",
    "iso3": "SAS",
    "population": {
      "year": 2024,
      "value": 1677384532
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4512296631866.32
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.4482842781708
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91920368329.151
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3724000
    }
  },
  "TSA": {
    "name": "South Asia (IDA & IBRD)",
    "normalizedName": "south asia ida and ibrd",
    "iso3": "TSA",
    "population": {
      "year": 2024,
      "value": 1677384532
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4512296631866.31
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.4482842781708
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91920368329.151
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3724000
    }
  },
  "SSD": {
    "name": "South Sudan",
    "normalizedName": "south sudan",
    "iso3": "SSD",
    "population": {
      "year": 2024,
      "value": 11943408
    },
    "gdpCurrentUsd": {
      "year": 2015,
      "value": 11997800760.2242
    },
    "industryShareOfGdp": {
      "year": 2015,
      "value": 33.0945353993221
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2027890373.09995
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 53000
    }
  },
  "ESP": {
    "name": "Spain",
    "normalizedName": "spain",
    "iso3": "ESP",
    "population": {
      "year": 2024,
      "value": 48848840
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1725671652742.19
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.4537517327028
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24615397928.7413
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 199000
    }
  },
  "LKA": {
    "name": "Sri Lanka",
    "normalizedName": "sri lanka",
    "iso3": "LKA",
    "population": {
      "year": 2024,
      "value": 21916000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 98963185509.6499
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5288051289463
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1333312353.41663
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 317000
    }
  },
  "KNA": {
    "name": "St. Kitts and Nevis",
    "normalizedName": "st kitts and nevis",
    "iso3": "KNA",
    "population": {
      "year": 2024,
      "value": 46843
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1122388888.88889
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.8513587091026
    }
  },
  "LCA": {
    "name": "St. Lucia",
    "normalizedName": "st lucia",
    "iso3": "LCA",
    "population": {
      "year": 2024,
      "value": 179744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2549062962.96296
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.75347513320073
    }
  },
  "MAF": {
    "name": "St. Martin (French part)",
    "normalizedName": "st martin french part",
    "iso3": "MAF",
    "population": {
      "year": 2024,
      "value": 26129
    },
    "gdpCurrentUsd": {
      "year": 2021,
      "value": 649206262.847519
    }
  },
  "VCT": {
    "name": "St. Vincent and the Grenadines",
    "normalizedName": "st vincent and the grenadines",
    "iso3": "VCT",
    "population": {
      "year": 2024,
      "value": 100616
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1157207407.40741
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.4209047323377
    }
  },
  "SSF": {
    "name": "Sub-Saharan Africa",
    "normalizedName": "sub saharan africa",
    "iso3": "SSF",
    "population": {
      "year": 2024,
      "value": 1291044964
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1979078503991.37
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2670056835849
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21674731700.4875
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1732000
    }
  },
  "SSA": {
    "name": "Sub-Saharan Africa (excluding high income)",
    "normalizedName": "sub saharan africa excluding high income",
    "iso3": "SSA",
    "population": {
      "year": 2024,
      "value": 1158863843
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1827170966475.93
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2687148218965
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 20726205566.9311
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1594000
    }
  },
  "TSS": {
    "name": "Sub-Saharan Africa (IDA & IBRD countries)",
    "normalizedName": "sub saharan africa ida and ibrd countries",
    "iso3": "TSS",
    "population": {
      "year": 2024,
      "value": 1291044964
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1979078503991.37
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2670056835849
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21674731700.4875
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1732000
    }
  },
  "SDN": {
    "name": "Sudan",
    "normalizedName": "sudan",
    "iso3": "SDN",
    "population": {
      "year": 2024,
      "value": 50448963
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49672435513.1126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.1519847472801
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 375212619.388697
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 144000
    }
  },
  "SUR": {
    "name": "Suriname",
    "normalizedName": "suriname",
    "iso3": "SUR",
    "population": {
      "year": 2024,
      "value": 634431
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4416775112.09627
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.0514487718833
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "SWE": {
    "name": "Sweden",
    "normalizedName": "sweden",
    "iso3": "SWE",
    "population": {
      "year": 2024,
      "value": 10569709
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 603715224265.798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.6861135924505
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 12040289402.7522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "CHE": {
    "name": "Switzerland",
    "normalizedName": "switzerland",
    "iso3": "CHE",
    "population": {
      "year": 2024,
      "value": 9005582
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 936564198048.516
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7247192539882
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6722303543.86997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "SYR": {
    "name": "Syrian Arab Republic",
    "normalizedName": "syrian arab republic",
    "iso3": "SYR",
    "population": {
      "year": 2024,
      "value": 24672760
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 23622827079.5047
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 12.0009587036365
    },
    "militaryExpenditureUsd": {
      "year": 2011,
      "value": 2494887483.1484
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 269000
    }
  },
  "TJK": {
    "name": "Tajikistan",
    "normalizedName": "tajikistan",
    "iso3": "TJK",
    "population": {
      "year": 2024,
      "value": 10590927
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14204575548.5536
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 33.6387708593471
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 246393473.020582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17000
    }
  },
  "TZA": {
    "name": "Tanzania",
    "normalizedName": "tanzania",
    "iso3": "TZA",
    "population": {
      "year": 2024,
      "value": 68560157
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 78844405385.2195
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.5715529790176
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 920849885.868755
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "THA": {
    "name": "Thailand",
    "normalizedName": "thailand",
    "iso3": "THA",
    "population": {
      "year": 2024,
      "value": 71668011
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 526517658841.684
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.1359776535892
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5522411647.48004
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 455000
    }
  },
  "TLS": {
    "name": "Timor-Leste",
    "normalizedName": "timor leste",
    "iso3": "TLS",
    "population": {
      "year": 2024,
      "value": 1400638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1865608515.41321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.8214186288296
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46400000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "TGO": {
    "name": "Togo",
    "normalizedName": "togo",
    "iso3": "TGO",
    "population": {
      "year": 2024,
      "value": 9515236
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10651180146.531
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.4297482322341
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 195347349.222552
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "TON": {
    "name": "Tonga",
    "normalizedName": "tonga",
    "iso3": "TON",
    "population": {
      "year": 2024,
      "value": 104175
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 591139749.44287
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 14.865250461644
    }
  },
  "TTO": {
    "name": "Trinidad and Tobago",
    "normalizedName": "trinidad and tobago",
    "iso3": "TTO",
    "population": {
      "year": 2024,
      "value": 1368333
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25633544529.4849
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.6437057869849
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 234544782.155796
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5000
    }
  },
  "TUN": {
    "name": "Tunisia",
    "normalizedName": "tunisia",
    "iso3": "TUN",
    "population": {
      "year": 2024,
      "value": 12277109
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51332285656.5422
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.5572512872385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1313683263.15451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 48000
    }
  },
  "TUR": {
    "name": "Turkiye",
    "normalizedName": "turkiye",
    "iso3": "TUR",
    "population": {
      "year": 2024,
      "value": 85518661
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1359123768774.12
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035682450148
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24978735534.6038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 512000
    }
  },
  "TKM": {
    "name": "Turkmenistan",
    "normalizedName": "turkmenistan",
    "iso3": "TKM",
    "population": {
      "year": 2024,
      "value": 7494498
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51387209872.2994
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.4826200082708
    },
    "militaryExpenditureUsd": {
      "year": 1999,
      "value": 111923076.923077
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 57000
    }
  },
  "TCA": {
    "name": "Turks and Caicos Islands",
    "normalizedName": "turks and caicos islands",
    "iso3": "TCA",
    "population": {
      "year": 2024,
      "value": 46535
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1745378000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.33694592231597
    }
  },
  "TUV": {
    "name": "Tuvalu",
    "normalizedName": "tuvalu",
    "iso3": "TUV",
    "population": {
      "year": 2024,
      "value": 9646
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 62280311.5852172
    },
    "industryShareOfGdp": {
      "year": 2015,
      "value": 7.01551020408163
    }
  },
  "UGA": {
    "name": "Uganda",
    "normalizedName": "uganda",
    "iso3": "UGA",
    "population": {
      "year": 2024,
      "value": 50015092
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53911907086.1525
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.8658125296098
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1116761828.70832
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 46000
    }
  },
  "UKR": {
    "name": "Ukraine",
    "normalizedName": "ukraine",
    "iso3": "UKR",
    "population": {
      "year": 2024,
      "value": 37860221
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 190741262414.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.0250669209845
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64704990025.4782
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 298000
    }
  },
  "ARE": {
    "name": "United Arab Emirates",
    "normalizedName": "united arab emirates",
    "iso3": "ARE",
    "population": {
      "year": 2024,
      "value": 10986400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 552324846834.581
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.3292859984628
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 22755071477.1954
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 63000
    }
  },
  "GBR": {
    "name": "United Kingdom",
    "normalizedName": "united kingdom",
    "iso3": "GBR",
    "population": {
      "year": 2024,
      "value": 69226000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3686033044482.13
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.1246523065486
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 81763173069.6744
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 153000
    }
  },
  "USA": {
    "name": "United States",
    "normalizedName": "united states",
    "iso3": "USA",
    "population": {
      "year": 2024,
      "value": 340110988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 28750956130731.2
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 17.8846533610262
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 997309000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1395000
    }
  },
  "URY": {
    "name": "Uruguay",
    "normalizedName": "uruguay",
    "iso3": "URY",
    "population": {
      "year": 2024,
      "value": 3386588
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 80961511073.5797
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7572573016825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1736764487.451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "UZB": {
    "name": "Uzbekistan",
    "normalizedName": "uzbekistan",
    "iso3": "UZB",
    "population": {
      "year": 2024,
      "value": 36361859
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 114965293466.611
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.8097631182563
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1440385072.20752
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 68000
    }
  },
  "VUT": {
    "name": "Vanuatu",
    "normalizedName": "vanuatu",
    "iso3": "VUT",
    "population": {
      "year": 2024,
      "value": 327777
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1117972034.22642
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 7.37210563507584
    }
  },
  "VEN": {
    "name": "Venezuela, RB",
    "normalizedName": "venezuela rb",
    "iso3": "VEN",
    "population": {
      "year": 2024,
      "value": 28405543
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 119802963257.783
    },
    "industryShareOfGdp": {
      "year": 2011,
      "value": 48.6321324133785
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 343000
    }
  },
  "VNM": {
    "name": "Viet Nam",
    "normalizedName": "viet nam",
    "iso3": "VNM",
    "population": {
      "year": 2024,
      "value": 100987686
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 476388230307.175
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.6414652034249
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 5500000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 522000
    }
  },
  "VIR": {
    "name": "Virgin Islands (U.S.)",
    "normalizedName": "virgin islands u s",
    "iso3": "VIR",
    "population": {
      "year": 2024,
      "value": 104377
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 4672000000
    }
  },
  "PSE": {
    "name": "West Bank and Gaza",
    "normalizedName": "west bank and gaza",
    "iso3": "PSE",
    "population": {
      "year": 2024,
      "value": 5289152
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13711100000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 15.5805444898279
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "WLD": {
    "name": "World",
    "normalizedName": "world",
    "iso3": "WLD",
    "population": {
      "year": 2024,
      "value": 8141808945
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 110982661180013
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6273911190008
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2651803473255.19
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27406000
    }
  },
  "YEM": {
    "name": "Yemen, Rep.",
    "normalizedName": "yemen rep",
    "iso3": "YEM",
    "population": {
      "year": 2024,
      "value": 40583164
    },
    "gdpCurrentUsd": {
      "year": 2018,
      "value": 21606160663.0318
    },
    "industryShareOfGdp": {
      "year": 2018,
      "value": 25.4429978433173
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 1714830843.68747
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 40000
    }
  },
  "ZMB": {
    "name": "Zambia",
    "normalizedName": "zambia",
    "iso3": "ZMB",
    "population": {
      "year": 2024,
      "value": 21314956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25303185342.2511
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.2465830565142
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 349668209.787907
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "ZWE": {
    "name": "Zimbabwe",
    "normalizedName": "zimbabwe",
    "iso3": "ZWE",
    "population": {
      "year": 2024,
      "value": 16634373
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 41539411516.4448
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.9926113141619
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 98394292.7162675
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 51000
    }
  }
};

export const generatedWorldIndicatorsByName: Record<string, RealWorldCountryIndicators> = {
  "аза стан республикасы": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "белоруссия": {
    "name": "Belarus",
    "normalizedName": "belarus",
    "iso3": "BLR",
    "population": {
      "year": 2024,
      "value": 9132629
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 75961865471.9129
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7081725380272
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1491391768.48364
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "босна и херцеговина": {
    "name": "Bosnia and Herzegovina",
    "normalizedName": "bosnia and herzegovina",
    "iso3": "BIH",
    "population": {
      "year": 2024,
      "value": 3164253
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29613572022.8993
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4260971974355
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 215974868.507652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "казахстан": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "киргизия": {
    "name": "Kyrgyz Republic",
    "normalizedName": "kyrgyz republic",
    "iso3": "KGZ",
    "population": {
      "year": 2024,
      "value": 7221868
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17478259659.2625
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7426957796029
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 473046660.875227
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "кыргыз республикасы": {
    "name": "Kyrgyz Republic",
    "normalizedName": "kyrgyz republic",
    "iso3": "KGZ",
    "population": {
      "year": 2024,
      "value": 7221868
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17478259659.2625
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7426957796029
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 473046660.875227
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "република българия": {
    "name": "Bulgaria",
    "normalizedName": "bulgaria",
    "iso3": "BGR",
    "population": {
      "year": 2024,
      "value": 6441421
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113343355779.985
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.1316956323365
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2329834254.14365
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "република северна македони а": {
    "name": "North Macedonia",
    "normalizedName": "north macedonia",
    "iso3": "MKD",
    "population": {
      "year": 2024,
      "value": 1824359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16951682245.4202
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0675864525462
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 353684979.985732
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "република срби а": {
    "name": "Serbia",
    "normalizedName": "serbia",
    "iso3": "SRB",
    "population": {
      "year": 2024,
      "value": 6586476
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90097765959.1114
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0721503113166
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2322830101.6066
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 32000
    }
  },
  "республика белоруссия": {
    "name": "Belarus",
    "normalizedName": "belarus",
    "iso3": "BLR",
    "population": {
      "year": 2024,
      "value": 9132629
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 75961865471.9129
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7081725380272
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1491391768.48364
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "республика казахстан": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "россииская федерация": {
    "name": "Russian Federation",
    "normalizedName": "russian federation",
    "iso3": "RUS",
    "population": {
      "year": 2024,
      "value": 143533851
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2173835806671.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7201326538798
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 148967275140.483
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1454000
    }
  },
  "узбекистон республикаси": {
    "name": "Uzbekistan",
    "normalizedName": "uzbekistan",
    "iso3": "UZB",
    "population": {
      "year": 2024,
      "value": 36361859
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 114965293466.611
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.8097631182563
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1440385072.20752
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 68000
    }
  },
  "ум урии то икистон": {
    "name": "Tajikistan",
    "normalizedName": "tajikistan",
    "iso3": "TJK",
    "population": {
      "year": 2024,
      "value": 10590927
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14204575548.5536
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 33.6387708593471
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 246393473.020582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17000
    }
  },
  "ad": {
    "name": "Andorra",
    "normalizedName": "andorra",
    "iso3": "AND",
    "population": {
      "year": 2024,
      "value": 81938
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4039842405.48117
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7530228782248
    }
  },
  "ae": {
    "name": "United Arab Emirates",
    "normalizedName": "united arab emirates",
    "iso3": "ARE",
    "population": {
      "year": 2024,
      "value": 10986400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 552324846834.581
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.3292859984628
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 22755071477.1954
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 63000
    }
  },
  "af": {
    "name": "Afghanistan",
    "normalizedName": "afghanistan",
    "iso3": "AFG",
    "population": {
      "year": 2024,
      "value": 42647492
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 17152234636.8715
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 13.4498227120978
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 278250788.014927
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 165000
    }
  },
  "afganistan": {
    "name": "Afghanistan",
    "normalizedName": "afghanistan",
    "iso3": "AFG",
    "population": {
      "year": 2024,
      "value": 42647492
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 17152234636.8715
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 13.4498227120978
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 278250788.014927
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 165000
    }
  },
  "afghanistan": {
    "name": "Afghanistan",
    "normalizedName": "afghanistan",
    "iso3": "AFG",
    "population": {
      "year": 2024,
      "value": 42647492
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 17152234636.8715
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 13.4498227120978
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 278250788.014927
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 165000
    }
  },
  "africa eastern and southern": {
    "name": "Africa Eastern and Southern",
    "normalizedName": "africa eastern and southern",
    "iso3": "AFE",
    "population": {
      "year": 2024,
      "value": 769280888
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1242693542929.85
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.9484293974407
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 13659048840.3166
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1200000
    }
  },
  "africa western and central": {
    "name": "Africa Western and Central",
    "normalizedName": "africa western and central",
    "iso3": "AFW",
    "population": {
      "year": 2024,
      "value": 521764076
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 736384961061.523
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.1765434821094
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8015682860.17091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 532000
    }
  },
  "ag": {
    "name": "Antigua and Barbuda",
    "normalizedName": "antigua and barbuda",
    "iso3": "ATG",
    "population": {
      "year": 2024,
      "value": 93772
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2207622874.07407
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 18.9871150486925
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "al": {
    "name": "Albania",
    "normalizedName": "albania",
    "iso3": "ALB",
    "population": {
      "year": 2024,
      "value": 2377128
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 27046429296.6673
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4011031082403
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 535472559.206879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "al ittihad al qumuri": {
    "name": "Comoros",
    "normalizedName": "comoros",
    "iso3": "COM",
    "population": {
      "year": 2024,
      "value": 866628
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1440991455.45188
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.55716190941501
    }
  },
  "al jumhuriyah al arabiyah as suriyah": {
    "name": "Syrian Arab Republic",
    "normalizedName": "syrian arab republic",
    "iso3": "SYR",
    "population": {
      "year": 2024,
      "value": 24672760
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 23622827079.5047
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 12.0009587036365
    },
    "militaryExpenditureUsd": {
      "year": 2011,
      "value": 2494887483.1484
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 269000
    }
  },
  "al jumhuriyah al libnaniyah": {
    "name": "Lebanon",
    "normalizedName": "lebanon",
    "iso3": "LBN",
    "population": {
      "year": 2024,
      "value": 5805962
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 20078620356.9931
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 2.0863020184691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 635471571.906355
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 80000
    }
  },
  "al jumhuriyyah al islamiyyah al muritaniyyah": {
    "name": "Mauritania",
    "normalizedName": "mauritania",
    "iso3": "MRT",
    "population": {
      "year": 2024,
      "value": 5169395
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10908045686.8808
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.5052071100395
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 260059017.269229
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "al jumhuriyyah al yamaniyyah": {
    "name": "Yemen, Rep.",
    "normalizedName": "yemen rep",
    "iso3": "YEM",
    "population": {
      "year": 2024,
      "value": 40583164
    },
    "gdpCurrentUsd": {
      "year": 2018,
      "value": 21606160663.0318
    },
    "industryShareOfGdp": {
      "year": 2018,
      "value": 25.4429978433173
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 1714830843.68747
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 40000
    }
  },
  "al jumhuriyyah at tunisiyyah": {
    "name": "Tunisia",
    "normalizedName": "tunisia",
    "iso3": "TUN",
    "population": {
      "year": 2024,
      "value": 12277109
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51332285656.5422
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.5572512872385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1313683263.15451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 48000
    }
  },
  "al mamlakah al arabiyyah as su udiyyah": {
    "name": "Saudi Arabia",
    "normalizedName": "saudi arabia",
    "iso3": "SAU",
    "population": {
      "year": 2024,
      "value": 35300280
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1239804533333.33
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.9344380522779
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 80330666666.6667
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 282000
    }
  },
  "al mamlakah al magribiyah": {
    "name": "Morocco",
    "normalizedName": "morocco",
    "iso3": "MAR",
    "population": {
      "year": 2024,
      "value": 38081173
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160610994054.734
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6379794827026
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5517924399.23385
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 246000
    }
  },
  "al mamlakah al urduniyah al hashimiyah": {
    "name": "Jordan",
    "normalizedName": "jordan",
    "iso3": "JOR",
    "population": {
      "year": 2024,
      "value": 11552876
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53352289577.4648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1350172397528
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2560281690.14085
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 116000
    }
  },
  "albania": {
    "name": "Albania",
    "normalizedName": "albania",
    "iso3": "ALB",
    "population": {
      "year": 2024,
      "value": 2377128
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 27046429296.6673
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4011031082403
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 535472559.206879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "algeria": {
    "name": "Algeria",
    "normalizedName": "algeria",
    "iso3": "DZA",
    "population": {
      "year": 2024,
      "value": 46814308
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 269322281664.773
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.1956789537864
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21811242555.0313
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 326000
    }
  },
  "algerie": {
    "name": "Algeria",
    "normalizedName": "algeria",
    "iso3": "DZA",
    "population": {
      "year": 2024,
      "value": 46814308
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 269322281664.773
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.1956789537864
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21811242555.0313
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 326000
    }
  },
  "am": {
    "name": "Armenia",
    "normalizedName": "armenia",
    "iso3": "ARM",
    "population": {
      "year": 2024,
      "value": 3033500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25955275380.0321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.8570663651858
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1418011710.7943
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "amelika samoa": {
    "name": "American Samoa",
    "normalizedName": "american samoa",
    "iso3": "ASM",
    "population": {
      "year": 2024,
      "value": 46765
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 871000000
    }
  },
  "american samoa": {
    "name": "American Samoa",
    "normalizedName": "american samoa",
    "iso3": "ASM",
    "population": {
      "year": 2024,
      "value": 46765
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 871000000
    }
  },
  "amerika samoa": {
    "name": "American Samoa",
    "normalizedName": "american samoa",
    "iso3": "ASM",
    "population": {
      "year": 2024,
      "value": 46765
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 871000000
    }
  },
  "andorra": {
    "name": "Andorra",
    "normalizedName": "andorra",
    "iso3": "AND",
    "population": {
      "year": 2024,
      "value": 81938
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4039842405.48117
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7530228782248
    }
  },
  "angola": {
    "name": "Angola",
    "normalizedName": "angola",
    "iso3": "AGO",
    "population": {
      "year": 2024,
      "value": 37885849
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 100998916781.079
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.56731745622
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 922050813.886942
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 117000
    }
  },
  "antigua and barbuda": {
    "name": "Antigua and Barbuda",
    "normalizedName": "antigua and barbuda",
    "iso3": "ATG",
    "population": {
      "year": 2024,
      "value": 93772
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2207622874.07407
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 18.9871150486925
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "ao": {
    "name": "Angola",
    "normalizedName": "angola",
    "iso3": "AGO",
    "population": {
      "year": 2024,
      "value": 37885849
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 100998916781.079
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.56731745622
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 922050813.886942
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 117000
    }
  },
  "aolepan aorokin majel": {
    "name": "Marshall Islands",
    "normalizedName": "marshall islands",
    "iso3": "MHL",
    "population": {
      "year": 2024,
      "value": 37548
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 290108489.990234
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.1762033498926
    }
  },
  "aotearoa": {
    "name": "New Zealand",
    "normalizedName": "new zealand",
    "iso3": "NZL",
    "population": {
      "year": 2024,
      "value": 5287500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 260172385097.616
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 19.6044449752619
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2998527517.58211
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "ar": {
    "name": "Argentina",
    "normalizedName": "argentina",
    "iso3": "ARG",
    "population": {
      "year": 2024,
      "value": 45696159
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 638365455340.04
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.9965975604249
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4177618452.20522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 103000
    }
  },
  "arab republic of egypt": {
    "name": "Egypt, Arab Rep.",
    "normalizedName": "egypt arab rep",
    "iso3": "EGY",
    "population": {
      "year": 2024,
      "value": 116538258
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 389059911003.566
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.5624789967949
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2396211163.82267
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 836000
    }
  },
  "arab world": {
    "name": "Arab World",
    "normalizedName": "arab world",
    "iso3": "ARB",
    "population": {
      "year": 2024,
      "value": 492612632
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3735881442514.34
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.7242298538506
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 136371136315.813
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3070000
    }
  },
  "argentina": {
    "name": "Argentina",
    "normalizedName": "argentina",
    "iso3": "ARG",
    "population": {
      "year": 2024,
      "value": 45696159
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 638365455340.04
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.9965975604249
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4177618452.20522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 103000
    }
  },
  "argentine republic": {
    "name": "Argentina",
    "normalizedName": "argentina",
    "iso3": "ARG",
    "population": {
      "year": 2024,
      "value": 45696159
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 638365455340.04
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.9965975604249
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4177618452.20522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 103000
    }
  },
  "armenia": {
    "name": "Armenia",
    "normalizedName": "armenia",
    "iso3": "ARM",
    "population": {
      "year": 2024,
      "value": 3033500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25955275380.0321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.8570663651858
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1418011710.7943
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "aruba": {
    "name": "Aruba",
    "normalizedName": "aruba",
    "iso3": "ABW",
    "population": {
      "year": 2024,
      "value": 107995
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4265650673.00236
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 9.73591736419981
    }
  },
  "as": {
    "name": "American Samoa",
    "normalizedName": "american samoa",
    "iso3": "ASM",
    "population": {
      "year": 2024,
      "value": 46765
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 871000000
    }
  },
  "as sumal": {
    "name": "Somalia, Fed. Rep.",
    "normalizedName": "somalia fed rep",
    "iso3": "SOM",
    "population": {
      "year": 2024,
      "value": 19009151
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11967000000
    },
    "industryShareOfGdp": {
      "year": 1986,
      "value": 9.65642836480582
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201854000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 14000
    }
  },
  "at": {
    "name": "Austria",
    "normalizedName": "austria",
    "iso3": "AUT",
    "population": {
      "year": 2024,
      "value": 9177982
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 534790720466.822
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.5834201904085
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5258693991.82582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "au": {
    "name": "Australia",
    "normalizedName": "australia",
    "iso3": "AUS",
    "population": {
      "year": 2024,
      "value": 27196812
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1757022451652.83
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5307319894404
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 33819572368.4211
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 60000
    }
  },
  "australia": {
    "name": "Australia",
    "normalizedName": "australia",
    "iso3": "AUS",
    "population": {
      "year": 2024,
      "value": 27196812
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1757022451652.83
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5307319894404
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 33819572368.4211
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 60000
    }
  },
  "austria": {
    "name": "Austria",
    "normalizedName": "austria",
    "iso3": "AUT",
    "population": {
      "year": 2024,
      "value": 9177982
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 534790720466.822
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.5834201904085
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5258693991.82582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "aw": {
    "name": "Aruba",
    "normalizedName": "aruba",
    "iso3": "ABW",
    "population": {
      "year": 2024,
      "value": 107995
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4265650673.00236
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 9.73591736419981
    }
  },
  "az": {
    "name": "Azerbaijan",
    "normalizedName": "azerbaijan",
    "iso3": "AZE",
    "population": {
      "year": 2024,
      "value": 10202830
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74315882352.9412
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.6119822379825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 3777088235.29412
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 82000
    }
  },
  "az rbaycan respublikas": {
    "name": "Azerbaijan",
    "normalizedName": "azerbaijan",
    "iso3": "AZE",
    "population": {
      "year": 2024,
      "value": 10202830
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74315882352.9412
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.6119822379825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 3777088235.29412
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 82000
    }
  },
  "azerbaijan": {
    "name": "Azerbaijan",
    "normalizedName": "azerbaijan",
    "iso3": "AZE",
    "population": {
      "year": 2024,
      "value": 10202830
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74315882352.9412
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.6119822379825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 3777088235.29412
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 82000
    }
  },
  "ba": {
    "name": "Bosnia and Herzegovina",
    "normalizedName": "bosnia and herzegovina",
    "iso3": "BIH",
    "population": {
      "year": 2024,
      "value": 3164253
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29613572022.8993
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4260971974355
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 215974868.507652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "bahamas": {
    "name": "Bahamas, The",
    "normalizedName": "bahamas the",
    "iso3": "BHS",
    "population": {
      "year": 2024,
      "value": 401283
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15832800000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.62558738820676
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "bahamas the": {
    "name": "Bahamas, The",
    "normalizedName": "bahamas the",
    "iso3": "BHS",
    "population": {
      "year": 2024,
      "value": 401283
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15832800000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.62558738820676
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "bahrain": {
    "name": "Bahrain",
    "normalizedName": "bahrain",
    "iso3": "BHR",
    "population": {
      "year": 2024,
      "value": 1588670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 47109734308.5106
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.2903517348565
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1383973404.25532
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "bangladesh": {
    "name": "Bangladesh",
    "normalizedName": "bangladesh",
    "iso3": "BGD",
    "population": {
      "year": 2024,
      "value": 173562364
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 450119432068.852
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.0971743458877
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4034561892.72044
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 227000
    }
  },
  "barbados": {
    "name": "Barbados",
    "normalizedName": "barbados",
    "iso3": "BRB",
    "population": {
      "year": 2024,
      "value": 282467
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7498050000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.3572128753476
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "bb": {
    "name": "Barbados",
    "normalizedName": "barbados",
    "iso3": "BRB",
    "population": {
      "year": 2024,
      "value": 282467
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7498050000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.3572128753476
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "bd": {
    "name": "Bangladesh",
    "normalizedName": "bangladesh",
    "iso3": "BGD",
    "population": {
      "year": 2024,
      "value": 173562364
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 450119432068.852
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.0971743458877
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4034561892.72044
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 227000
    }
  },
  "be": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "belarus": {
    "name": "Belarus",
    "normalizedName": "belarus",
    "iso3": "BLR",
    "population": {
      "year": 2024,
      "value": 9132629
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 75961865471.9129
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7081725380272
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1491391768.48364
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "belgie": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "belgien": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "belgique": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "belgium": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "belize": {
    "name": "Belize",
    "normalizedName": "belize",
    "iso3": "BLZ",
    "population": {
      "year": 2024,
      "value": 417072
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3203631800
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 14.5714201512027
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 30137800
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "beluu er a belau": {
    "name": "Palau",
    "normalizedName": "palau",
    "iso3": "PLW",
    "population": {
      "year": 2024,
      "value": 17695
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 276733062.744141
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 10.0673824813859
    }
  },
  "benin": {
    "name": "Benin",
    "normalizedName": "benin",
    "iso3": "BEN",
    "population": {
      "year": 2024,
      "value": 14462724
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 21482643706.4249
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3838276050023
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 154107719.732787
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "bermuda": {
    "name": "Bermuda",
    "normalizedName": "bermuda",
    "iso3": "BMU",
    "population": {
      "year": 2024,
      "value": 64636
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 9233600000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 4.63917441657433
    }
  },
  "bf": {
    "name": "Burkina Faso",
    "normalizedName": "burkina faso",
    "iso3": "BFA",
    "population": {
      "year": 2024,
      "value": 23548781
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 23124729853.0218
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5145073963928
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1023672220.14258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "bg": {
    "name": "Bulgaria",
    "normalizedName": "bulgaria",
    "iso3": "BGR",
    "population": {
      "year": 2024,
      "value": 6441421
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113343355779.985
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.1316956323365
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2329834254.14365
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "bh": {
    "name": "Bahrain",
    "normalizedName": "bahrain",
    "iso3": "BHR",
    "population": {
      "year": 2024,
      "value": 1588670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 47109734308.5106
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.2903517348565
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1383973404.25532
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "bharat": {
    "name": "India",
    "normalizedName": "india",
    "iso3": "IND",
    "population": {
      "year": 2024,
      "value": 1450935791
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3909891533858.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.6285041297852
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 86125976248.5524
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3068000
    }
  },
  "bharat ganrajya": {
    "name": "India",
    "normalizedName": "india",
    "iso3": "IND",
    "population": {
      "year": 2024,
      "value": 1450935791
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3909891533858.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.6285041297852
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 86125976248.5524
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3068000
    }
  },
  "bhutan": {
    "name": "Bhutan",
    "normalizedName": "bhutan",
    "iso3": "BTN",
    "population": {
      "year": 2024,
      "value": 791524
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 3012896789.24928
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 29.4044714570934
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 6000
    }
  },
  "bi": {
    "name": "Burundi",
    "normalizedName": "burundi",
    "iso3": "BDI",
    "population": {
      "year": 2024,
      "value": 14047786
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3082433067.32634
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.6555373481347
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 171829784.578258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 31000
    }
  },
  "bielarus": {
    "name": "Belarus",
    "normalizedName": "belarus",
    "iso3": "BLR",
    "population": {
      "year": 2024,
      "value": 9132629
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 75961865471.9129
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7081725380272
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1491391768.48364
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "bj": {
    "name": "Benin",
    "normalizedName": "benin",
    "iso3": "BEN",
    "population": {
      "year": 2024,
      "value": 14462724
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 21482643706.4249
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3838276050023
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 154107719.732787
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "bm": {
    "name": "Bermuda",
    "normalizedName": "bermuda",
    "iso3": "BMU",
    "population": {
      "year": 2024,
      "value": 64636
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 9233600000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 4.63917441657433
    }
  },
  "bn": {
    "name": "Brunei Darussalam",
    "normalizedName": "brunei darussalam",
    "iso3": "BRN",
    "population": {
      "year": 2024,
      "value": 462721
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15340808592.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 61.6755225796828
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 558608208.955224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "bo": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "bolivarian republic of venezuela": {
    "name": "Venezuela, RB",
    "normalizedName": "venezuela rb",
    "iso3": "VEN",
    "population": {
      "year": 2024,
      "value": 28405543
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 119802963257.783
    },
    "industryShareOfGdp": {
      "year": 2011,
      "value": 48.6321324133785
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 343000
    }
  },
  "bolivia": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "bolivia plurinational state of": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "bosnia and herzegovina": {
    "name": "Bosnia and Herzegovina",
    "normalizedName": "bosnia and herzegovina",
    "iso3": "BIH",
    "population": {
      "year": 2024,
      "value": 3164253
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29613572022.8993
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4260971974355
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 215974868.507652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "bosnia herzegovina": {
    "name": "Bosnia and Herzegovina",
    "normalizedName": "bosnia and herzegovina",
    "iso3": "BIH",
    "population": {
      "year": 2024,
      "value": 3164253
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29613572022.8993
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4260971974355
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 215974868.507652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "botswana": {
    "name": "Botswana",
    "normalizedName": "botswana",
    "iso3": "BWA",
    "population": {
      "year": 2024,
      "value": 2521139
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19402063512.9066
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.3592759128261
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 567822651.448639
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "br": {
    "name": "Brazil",
    "normalizedName": "brazil",
    "iso3": "BRA",
    "population": {
      "year": 2024,
      "value": 211998573
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2185821648943.86
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9406935313888
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 20947723265.0291
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 762000
    }
  },
  "brasil": {
    "name": "Brazil",
    "normalizedName": "brazil",
    "iso3": "BRA",
    "population": {
      "year": 2024,
      "value": 211998573
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2185821648943.86
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9406935313888
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 20947723265.0291
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 762000
    }
  },
  "brazil": {
    "name": "Brazil",
    "normalizedName": "brazil",
    "iso3": "BRA",
    "population": {
      "year": 2024,
      "value": 211998573
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2185821648943.86
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9406935313888
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 20947723265.0291
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 762000
    }
  },
  "british virgin islands": {
    "name": "British Virgin Islands",
    "normalizedName": "british virgin islands",
    "iso3": "VGB",
    "population": {
      "year": 2024,
      "value": 39471
    }
  },
  "brunei": {
    "name": "Brunei Darussalam",
    "normalizedName": "brunei darussalam",
    "iso3": "BRN",
    "population": {
      "year": 2024,
      "value": 462721
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15340808592.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 61.6755225796828
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 558608208.955224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "brunei darussalam": {
    "name": "Brunei Darussalam",
    "normalizedName": "brunei darussalam",
    "iso3": "BRN",
    "population": {
      "year": 2024,
      "value": 462721
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15340808592.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 61.6755225796828
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 558608208.955224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "bs": {
    "name": "Bahamas, The",
    "normalizedName": "bahamas the",
    "iso3": "BHS",
    "population": {
      "year": 2024,
      "value": 401283
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15832800000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.62558738820676
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "bt": {
    "name": "Bhutan",
    "normalizedName": "bhutan",
    "iso3": "BTN",
    "population": {
      "year": 2024,
      "value": 791524
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 3012896789.24928
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 29.4044714570934
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 6000
    }
  },
  "bulgaria": {
    "name": "Bulgaria",
    "normalizedName": "bulgaria",
    "iso3": "BGR",
    "population": {
      "year": 2024,
      "value": 6441421
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113343355779.985
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.1316956323365
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2329834254.14365
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "buliwya": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "buliwya mamallaqta": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "bundesrepublik deutschland": {
    "name": "Germany",
    "normalizedName": "germany",
    "iso3": "DEU",
    "population": {
      "year": 2024,
      "value": 83516593
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4685592577804.69
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6229541900267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 88458476389.5109
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 183000
    }
  },
  "burkina faso": {
    "name": "Burkina Faso",
    "normalizedName": "burkina faso",
    "iso3": "BFA",
    "population": {
      "year": 2024,
      "value": 23548781
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 23124729853.0218
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5145073963928
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1023672220.14258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "burma": {
    "name": "Myanmar",
    "normalizedName": "myanmar",
    "iso3": "MMR",
    "population": {
      "year": 2024,
      "value": 54500091
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74068349523.8095
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.8123706470066
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5011272415.12673
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 463000
    }
  },
  "burundi": {
    "name": "Burundi",
    "normalizedName": "burundi",
    "iso3": "BDI",
    "population": {
      "year": 2024,
      "value": 14047786
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3082433067.32634
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.6555373481347
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 171829784.578258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 31000
    }
  },
  "bw": {
    "name": "Botswana",
    "normalizedName": "botswana",
    "iso3": "BWA",
    "population": {
      "year": 2024,
      "value": 2521139
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19402063512.9066
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.3592759128261
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 567822651.448639
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "by": {
    "name": "Belarus",
    "normalizedName": "belarus",
    "iso3": "BLR",
    "population": {
      "year": 2024,
      "value": 9132629
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 75961865471.9129
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7081725380272
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1491391768.48364
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "bz": {
    "name": "Belize",
    "normalizedName": "belize",
    "iso3": "BLZ",
    "population": {
      "year": 2024,
      "value": 417072
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3203631800
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 14.5714201512027
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 30137800
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "ca": {
    "name": "Canada",
    "normalizedName": "canada",
    "iso3": "CAN",
    "population": {
      "year": 2024,
      "value": 41288599
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2243636826633.76
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 25.3317475177596
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 29346897810.219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 72000
    }
  },
  "cabo verde": {
    "name": "Cabo Verde",
    "normalizedName": "cabo verde",
    "iso3": "CPV",
    "population": {
      "year": 2024,
      "value": 524877
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2725414150.72735
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6673986664263
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16827224.9254434
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "cambodia": {
    "name": "Cambodia",
    "normalizedName": "cambodia",
    "iso3": "KHM",
    "population": {
      "year": 2024,
      "value": 17638801
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 46352647037.2406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 41.7506561774631
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 720543532.173392
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 191000
    }
  },
  "cameroon": {
    "name": "Cameroon",
    "normalizedName": "cameroon",
    "iso3": "CMR",
    "population": {
      "year": 2024,
      "value": 29123744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53296694320.2057
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.2350957105105
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 534852005.33635
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 34000
    }
  },
  "canada": {
    "name": "Canada",
    "normalizedName": "canada",
    "iso3": "CAN",
    "population": {
      "year": 2024,
      "value": 41288599
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2243636826633.76
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 25.3317475177596
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 29346897810.219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 72000
    }
  },
  "cape verde": {
    "name": "Cabo Verde",
    "normalizedName": "cabo verde",
    "iso3": "CPV",
    "population": {
      "year": 2024,
      "value": 524877
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2725414150.72735
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6673986664263
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16827224.9254434
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "caribbean small states": {
    "name": "Caribbean small states",
    "normalizedName": "caribbean small states",
    "iso3": "CSS",
    "population": {
      "year": 2024,
      "value": 4539060
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90344593407.0488
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.1434993408655
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "cayman islands": {
    "name": "Cayman Islands",
    "normalizedName": "cayman islands",
    "iso3": "CYM",
    "population": {
      "year": 2024,
      "value": 74457
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 7241244269.45972
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 7.84424780332668
    }
  },
  "cd": {
    "name": "Congo, Dem. Rep.",
    "normalizedName": "congo dem rep",
    "iso3": "COD",
    "population": {
      "year": 2024,
      "value": 109276265
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 70962185790.7094
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.869084235537
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 899187778.403836
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 134000
    }
  },
  "central african republic": {
    "name": "Central African Republic",
    "normalizedName": "central african republic",
    "iso3": "CAF",
    "population": {
      "year": 2024,
      "value": 5330690
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2751494281.06887
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0334561668613
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 71174969.9459274
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "central europe and the baltics": {
    "name": "Central Europe and the Baltics",
    "normalizedName": "central europe and the baltics",
    "iso3": "CEB",
    "population": {
      "year": 2024,
      "value": 100061963
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2462005273603.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.0454530207636
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 71231210954.8914
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 525000
    }
  },
  "ceska republika": {
    "name": "Czechia",
    "normalizedName": "czechia",
    "iso3": "CZE",
    "population": {
      "year": 2024,
      "value": 10905028
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 347034062928.479
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.2098380644386
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6524946704.27873
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "cesko": {
    "name": "Czechia",
    "normalizedName": "czechia",
    "iso3": "CZE",
    "population": {
      "year": 2024,
      "value": 10905028
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 347034062928.479
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.2098380644386
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6524946704.27873
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "cf": {
    "name": "Central African Republic",
    "normalizedName": "central african republic",
    "iso3": "CAF",
    "population": {
      "year": 2024,
      "value": 5330690
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2751494281.06887
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0334561668613
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 71174969.9459274
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "cg": {
    "name": "Congo, Rep.",
    "normalizedName": "congo rep",
    "iso3": "COG",
    "population": {
      "year": 2024,
      "value": 6332961
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15719986076.6464
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 40.121557238814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 182044402.521739
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "ch": {
    "name": "Switzerland",
    "normalizedName": "switzerland",
    "iso3": "CHE",
    "population": {
      "year": 2024,
      "value": 9005582
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 936564198048.516
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7247192539882
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6722303543.86997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "chad": {
    "name": "Chad",
    "normalizedName": "chad",
    "iso3": "TCD",
    "population": {
      "year": 2024,
      "value": 20299123
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19518819751.283
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.6836279280408
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 557711240.140698
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 45000
    }
  },
  "channel islands": {
    "name": "Channel Islands",
    "normalizedName": "channel islands",
    "iso3": "CHI",
    "population": {
      "year": 2024,
      "value": 168126
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 12507320838.3932
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 8.22051703911843
    }
  },
  "chile": {
    "name": "Chile",
    "normalizedName": "chile",
    "iso3": "CHL",
    "population": {
      "year": 2024,
      "value": 19764771
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 330267137371.592
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.0858422756464
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5105441707.26122
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 114000
    }
  },
  "china": {
    "name": "China",
    "normalizedName": "china",
    "iso3": "CHN",
    "population": {
      "year": 2024,
      "value": 1408975000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18743803170827.2
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4756594453045
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 313658330217.176
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2535000
    }
  },
  "choson minjujuui inmin konghwaguk": {
    "name": "Korea, Dem. People's Rep.",
    "normalizedName": "korea dem peoples rep",
    "iso3": "PRK",
    "population": {
      "year": 2024,
      "value": 26498823
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1604444444.44444
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1469000
    }
  },
  "ci": {
    "name": "Cote d'Ivoire",
    "normalizedName": "cote divoire",
    "iso3": "CIV",
    "population": {
      "year": 2024,
      "value": 31934230
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 87113179149.284
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0438599104554
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 658353218.218127
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "cl": {
    "name": "Chile",
    "normalizedName": "chile",
    "iso3": "CHL",
    "population": {
      "year": 2024,
      "value": 19764771
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 330267137371.592
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.0858422756464
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5105441707.26122
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 114000
    }
  },
  "cm": {
    "name": "Cameroon",
    "normalizedName": "cameroon",
    "iso3": "CMR",
    "population": {
      "year": 2024,
      "value": 29123744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53296694320.2057
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.2350957105105
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 534852005.33635
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 34000
    }
  },
  "cn": {
    "name": "China",
    "normalizedName": "china",
    "iso3": "CHN",
    "population": {
      "year": 2024,
      "value": 1408975000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18743803170827.2
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4756594453045
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 313658330217.176
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2535000
    }
  },
  "co": {
    "name": "Colombia",
    "normalizedName": "colombia",
    "iso3": "COL",
    "population": {
      "year": 2024,
      "value": 52886363
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 418818154879.271
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0607806747001
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15096259111.9062
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 428000
    }
  },
  "co operative republic of guyana": {
    "name": "Guyana",
    "normalizedName": "guyana",
    "iso3": "GUY",
    "population": {
      "year": 2024,
      "value": 831087
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24662709832.1343
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 76.0337794804727
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201841558.938087
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "collectivite de saint martin": {
    "name": "St. Martin (French part)",
    "normalizedName": "st martin french part",
    "iso3": "MAF",
    "population": {
      "year": 2024,
      "value": 26129
    },
    "gdpCurrentUsd": {
      "year": 2021,
      "value": 649206262.847519
    }
  },
  "collectivity of saint martin": {
    "name": "St. Martin (French part)",
    "normalizedName": "st martin french part",
    "iso3": "MAF",
    "population": {
      "year": 2024,
      "value": 26129
    },
    "gdpCurrentUsd": {
      "year": 2021,
      "value": 649206262.847519
    }
  },
  "colombia": {
    "name": "Colombia",
    "normalizedName": "colombia",
    "iso3": "COL",
    "population": {
      "year": 2024,
      "value": 52886363
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 418818154879.271
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0607806747001
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15096259111.9062
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 428000
    }
  },
  "commonwealth of australia": {
    "name": "Australia",
    "normalizedName": "australia",
    "iso3": "AUS",
    "population": {
      "year": 2024,
      "value": 27196812
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1757022451652.83
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5307319894404
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 33819572368.4211
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 60000
    }
  },
  "commonwealth of dominica": {
    "name": "Dominica",
    "normalizedName": "dominica",
    "iso3": "DMA",
    "population": {
      "year": 2024,
      "value": 66205
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 688881481.481481
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.8759556554372
    }
  },
  "commonwealth of puerto rico": {
    "name": "Puerto Rico (US)",
    "normalizedName": "puerto rico us",
    "iso3": "PRI",
    "population": {
      "year": 2024,
      "value": 3203295
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 126029527033.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 47.1610117080772
    }
  },
  "commonwealth of the bahamas": {
    "name": "Bahamas, The",
    "normalizedName": "bahamas the",
    "iso3": "BHS",
    "population": {
      "year": 2024,
      "value": 401283
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15832800000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.62558738820676
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "commonwealth of the northern mariana islands": {
    "name": "Northern Mariana Islands",
    "normalizedName": "northern mariana islands",
    "iso3": "MNP",
    "population": {
      "year": 2024,
      "value": 44278
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 1096000000
    }
  },
  "comoros": {
    "name": "Comoros",
    "normalizedName": "comoros",
    "iso3": "COM",
    "population": {
      "year": 2024,
      "value": 866628
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1440991455.45188
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.55716190941501
    }
  },
  "cong hoa xa hoi chu nghia viet nam": {
    "name": "Viet Nam",
    "normalizedName": "viet nam",
    "iso3": "VNM",
    "population": {
      "year": 2024,
      "value": 100987686
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 476388230307.175
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.6414652034249
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 5500000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 522000
    }
  },
  "congo": {
    "name": "Congo, Rep.",
    "normalizedName": "congo rep",
    "iso3": "COG",
    "population": {
      "year": 2024,
      "value": 6332961
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15719986076.6464
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 40.121557238814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 182044402.521739
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "congo brazzaville": {
    "name": "Congo, Rep.",
    "normalizedName": "congo rep",
    "iso3": "COG",
    "population": {
      "year": 2024,
      "value": 6332961
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15719986076.6464
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 40.121557238814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 182044402.521739
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "congo dem rep": {
    "name": "Congo, Dem. Rep.",
    "normalizedName": "congo dem rep",
    "iso3": "COD",
    "population": {
      "year": 2024,
      "value": 109276265
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 70962185790.7094
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.869084235537
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 899187778.403836
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 134000
    }
  },
  "congo kinshasa": {
    "name": "Congo, Dem. Rep.",
    "normalizedName": "congo dem rep",
    "iso3": "COD",
    "population": {
      "year": 2024,
      "value": 109276265
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 70962185790.7094
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.869084235537
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 899187778.403836
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 134000
    }
  },
  "congo rep": {
    "name": "Congo, Rep.",
    "normalizedName": "congo rep",
    "iso3": "COG",
    "population": {
      "year": 2024,
      "value": 6332961
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15719986076.6464
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 40.121557238814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 182044402.521739
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "congo the democratic republic of the": {
    "name": "Congo, Dem. Rep.",
    "normalizedName": "congo dem rep",
    "iso3": "COD",
    "population": {
      "year": 2024,
      "value": 109276265
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 70962185790.7094
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.869084235537
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 899187778.403836
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 134000
    }
  },
  "costa rica": {
    "name": "Costa Rica",
    "normalizedName": "costa rica",
    "iso3": "CRI",
    "population": {
      "year": 2024,
      "value": 5129910
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 95350423176.5962
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.7069225452506
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "cote divoire": {
    "name": "Cote d'Ivoire",
    "normalizedName": "cote divoire",
    "iso3": "CIV",
    "population": {
      "year": 2024,
      "value": 31934230
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 87113179149.284
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0438599104554
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 658353218.218127
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "country of curacao": {
    "name": "Curacao",
    "normalizedName": "curacao",
    "iso3": "CUW",
    "population": {
      "year": 2024,
      "value": 155967
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3561178196.20713
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1862862941161
    }
  },
  "cr": {
    "name": "Costa Rica",
    "normalizedName": "costa rica",
    "iso3": "CRI",
    "population": {
      "year": 2024,
      "value": 5129910
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 95350423176.5962
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.7069225452506
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "crna gora": {
    "name": "Montenegro",
    "normalizedName": "montenegro",
    "iso3": "MNE",
    "population": {
      "year": 2024,
      "value": 623525
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 8270016670.86774
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1791547564628
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 150033208.503973
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "croatia": {
    "name": "Croatia",
    "normalizedName": "croatia",
    "iso3": "HRV",
    "population": {
      "year": 2024,
      "value": 3866200
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 92983810328.9088
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.1915825783267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1629055602.0691
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "cu": {
    "name": "Cuba",
    "normalizedName": "cuba",
    "iso3": "CUB",
    "population": {
      "year": 2024,
      "value": 10979783
    },
    "gdpCurrentUsd": {
      "year": 2020,
      "value": 107352000000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.8481550383595
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 128609126.95598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 76000
    }
  },
  "cuba": {
    "name": "Cuba",
    "normalizedName": "cuba",
    "iso3": "CUB",
    "population": {
      "year": 2024,
      "value": 10979783
    },
    "gdpCurrentUsd": {
      "year": 2020,
      "value": 107352000000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.8481550383595
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 128609126.95598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 76000
    }
  },
  "cumhuriyi tocikiston": {
    "name": "Tajikistan",
    "normalizedName": "tajikistan",
    "iso3": "TJK",
    "population": {
      "year": 2024,
      "value": 10590927
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14204575548.5536
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 33.6387708593471
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 246393473.020582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17000
    }
  },
  "curacao": {
    "name": "Curacao",
    "normalizedName": "curacao",
    "iso3": "CUW",
    "population": {
      "year": 2024,
      "value": 155967
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3561178196.20713
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1862862941161
    }
  },
  "cv": {
    "name": "Cabo Verde",
    "normalizedName": "cabo verde",
    "iso3": "CPV",
    "population": {
      "year": 2024,
      "value": 524877
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2725414150.72735
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6673986664263
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16827224.9254434
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "cw": {
    "name": "Curacao",
    "normalizedName": "curacao",
    "iso3": "CUW",
    "population": {
      "year": 2024,
      "value": 155967
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3561178196.20713
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1862862941161
    }
  },
  "cy": {
    "name": "Cyprus",
    "normalizedName": "cyprus",
    "iso3": "CYP",
    "population": {
      "year": 2024,
      "value": 1358282
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37634533331.8902
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.1357928688814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 598185755.607045
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "cyprus": {
    "name": "Cyprus",
    "normalizedName": "cyprus",
    "iso3": "CYP",
    "population": {
      "year": 2024,
      "value": 1358282
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37634533331.8902
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.1357928688814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 598185755.607045
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "cz": {
    "name": "Czechia",
    "normalizedName": "czechia",
    "iso3": "CZE",
    "population": {
      "year": 2024,
      "value": 10905028
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 347034062928.479
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.2098380644386
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6524946704.27873
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "czech republic": {
    "name": "Czechia",
    "normalizedName": "czechia",
    "iso3": "CZE",
    "population": {
      "year": 2024,
      "value": 10905028
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 347034062928.479
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.2098380644386
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6524946704.27873
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "czechia": {
    "name": "Czechia",
    "normalizedName": "czechia",
    "iso3": "CZE",
    "population": {
      "year": 2024,
      "value": 10905028
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 347034062928.479
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.2098380644386
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6524946704.27873
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "danmark": {
    "name": "Denmark",
    "normalizedName": "denmark",
    "iso3": "DNK",
    "population": {
      "year": 2024,
      "value": 5976992
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 424524722037.047
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.1417253330521
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 9958899778.69112
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "dawlat al kuwait": {
    "name": "Kuwait",
    "normalizedName": "kuwait",
    "iso3": "KWT",
    "population": {
      "year": 2024,
      "value": 4897263
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160227273053.334
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 57.1268652520388
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7792925565.71038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "dawlat filastin": {
    "name": "West Bank and Gaza",
    "normalizedName": "west bank and gaza",
    "iso3": "PSE",
    "population": {
      "year": 2024,
      "value": 5289152
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13711100000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 15.5805444898279
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "dawlat iritriya": {
    "name": "Eritrea",
    "normalizedName": "eritrea",
    "iso3": "ERI",
    "population": {
      "year": 2024,
      "value": 3535603
    },
    "gdpCurrentUsd": {
      "year": 2011,
      "value": 2065001626.01626
    },
    "industryShareOfGdp": {
      "year": 2009,
      "value": 21.8193391437224
    },
    "militaryExpenditureUsd": {
      "year": 2003,
      "value": 181583668.998912
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 202000
    }
  },
  "dawlat libya": {
    "name": "Libya",
    "normalizedName": "libya",
    "iso3": "LBY",
    "population": {
      "year": 2024,
      "value": 7381023
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 48487151215.345
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 73.4971404182672
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 1573682777.31469
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "dawlat qatar": {
    "name": "Qatar",
    "normalizedName": "qatar",
    "iso3": "QAT",
    "population": {
      "year": 2024,
      "value": 2857822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 219162637362.637
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 58.236268915653
    },
    "militaryExpenditureUsd": {
      "year": 2022,
      "value": 15412087912.0879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "de": {
    "name": "Germany",
    "normalizedName": "germany",
    "iso3": "DEU",
    "population": {
      "year": 2024,
      "value": 83516593
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4685592577804.69
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6229541900267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 88458476389.5109
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 183000
    }
  },
  "democratic peoples republic of korea": {
    "name": "Korea, Dem. People's Rep.",
    "normalizedName": "korea dem peoples rep",
    "iso3": "PRK",
    "population": {
      "year": 2024,
      "value": 26498823
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1604444444.44444
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1469000
    }
  },
  "democratic republic of sao tome and principe": {
    "name": "Sao Tome and Principe",
    "normalizedName": "sao tome and principe",
    "iso3": "STP",
    "population": {
      "year": 2024,
      "value": 235536
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 822154621.088897
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 2.83446203881425
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 1000
    }
  },
  "democratic republic of the congo": {
    "name": "Congo, Dem. Rep.",
    "normalizedName": "congo dem rep",
    "iso3": "COD",
    "population": {
      "year": 2024,
      "value": 109276265
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 70962185790.7094
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.869084235537
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 899187778.403836
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 134000
    }
  },
  "democratic republic of timor leste": {
    "name": "Timor-Leste",
    "normalizedName": "timor leste",
    "iso3": "TLS",
    "population": {
      "year": 2024,
      "value": 1400638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1865608515.41321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.8214186288296
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46400000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "democratic socialist republic of sri lanka": {
    "name": "Sri Lanka",
    "normalizedName": "sri lanka",
    "iso3": "LKA",
    "population": {
      "year": 2024,
      "value": 21916000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 98963185509.6499
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5288051289463
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1333312353.41663
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 317000
    }
  },
  "denmark": {
    "name": "Denmark",
    "normalizedName": "denmark",
    "iso3": "DNK",
    "population": {
      "year": 2024,
      "value": 5976992
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 424524722037.047
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.1417253330521
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 9958899778.69112
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "dhivehi raajjeyge jumhooriyya": {
    "name": "Maldives",
    "normalizedName": "maldives",
    "iso3": "MDV",
    "population": {
      "year": 2024,
      "value": 527799
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7061608267.25451
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.19750765842896
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 5000
    }
  },
  "dj": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "djibouti": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "dk": {
    "name": "Denmark",
    "normalizedName": "denmark",
    "iso3": "DNK",
    "population": {
      "year": 2024,
      "value": 5976992
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 424524722037.047
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.1417253330521
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 9958899778.69112
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "dm": {
    "name": "Dominica",
    "normalizedName": "dominica",
    "iso3": "DMA",
    "population": {
      "year": 2024,
      "value": 66205
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 688881481.481481
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.8759556554372
    }
  },
  "do": {
    "name": "Dominican Republic",
    "normalizedName": "dominican republic",
    "iso3": "DOM",
    "population": {
      "year": 2024,
      "value": 11427557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 124282245638.568
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.724388436827
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 980991970.499619
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "dominica": {
    "name": "Dominica",
    "normalizedName": "dominica",
    "iso3": "DMA",
    "population": {
      "year": 2024,
      "value": 66205
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 688881481.481481
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.8759556554372
    }
  },
  "dominican republic": {
    "name": "Dominican Republic",
    "normalizedName": "dominican republic",
    "iso3": "DOM",
    "population": {
      "year": 2024,
      "value": 11427557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 124282245638.568
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.724388436827
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 980991970.499619
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "dominique": {
    "name": "Dominica",
    "normalizedName": "dominica",
    "iso3": "DMA",
    "population": {
      "year": 2024,
      "value": 66205
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 688881481.481481
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.8759556554372
    }
  },
  "dprk": {
    "name": "Korea, Dem. People's Rep.",
    "normalizedName": "korea dem peoples rep",
    "iso3": "PRK",
    "population": {
      "year": 2024,
      "value": 26498823
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1604444444.44444
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1469000
    }
  },
  "dr congo": {
    "name": "Congo, Dem. Rep.",
    "normalizedName": "congo dem rep",
    "iso3": "COD",
    "population": {
      "year": 2024,
      "value": 109276265
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 70962185790.7094
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.869084235537
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 899187778.403836
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 134000
    }
  },
  "drc": {
    "name": "Congo, Dem. Rep.",
    "normalizedName": "congo dem rep",
    "iso3": "COD",
    "population": {
      "year": 2024,
      "value": 109276265
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 70962185790.7094
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.869084235537
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 899187778.403836
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 134000
    }
  },
  "dz": {
    "name": "Algeria",
    "normalizedName": "algeria",
    "iso3": "DZA",
    "population": {
      "year": 2024,
      "value": 46814308
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 269322281664.773
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.1956789537864
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21811242555.0313
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 326000
    }
  },
  "dzayer": {
    "name": "Algeria",
    "normalizedName": "algeria",
    "iso3": "DZA",
    "population": {
      "year": 2024,
      "value": 46814308
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 269322281664.773
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.1956789537864
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21811242555.0313
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 326000
    }
  },
  "early demographic dividend": {
    "name": "Early-demographic dividend",
    "normalizedName": "early demographic dividend",
    "iso3": "EAR",
    "population": {
      "year": 2024,
      "value": 3552278604
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15808304487948.1
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.4003843575144
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 347317896826.461
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11028000
    }
  },
  "east asia and pacific": {
    "name": "East Asia & Pacific",
    "normalizedName": "east asia and pacific",
    "iso3": "EAS",
    "population": {
      "year": 2024,
      "value": 2388319494
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 32017179839273
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.1703069706237
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 518539647763.392
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7909000
    }
  },
  "east asia and pacific excluding high income": {
    "name": "East Asia & Pacific (excluding high income)",
    "normalizedName": "east asia and pacific excluding high income",
    "iso3": "EAP",
    "population": {
      "year": 2024,
      "value": 2141122258
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22260810771875.1
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4067585951681
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 346781682154.725
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6761000
    }
  },
  "east asia and pacific ida and ibrd countries": {
    "name": "East Asia & Pacific (IDA & IBRD countries)",
    "normalizedName": "east asia and pacific ida and ibrd countries",
    "iso3": "TEA",
    "population": {
      "year": 2024,
      "value": 2114653077
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22233362919728.4
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4005261441141
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 346781682154.725
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5292000
    }
  },
  "east timor": {
    "name": "Timor-Leste",
    "normalizedName": "timor leste",
    "iso3": "TLS",
    "population": {
      "year": 2024,
      "value": 1400638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1865608515.41321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.8214186288296
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46400000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "ec": {
    "name": "Ecuador",
    "normalizedName": "ecuador",
    "iso3": "ECU",
    "population": {
      "year": 2024,
      "value": 18135478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 124676074700
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5126558399741
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2698000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "ecuador": {
    "name": "Ecuador",
    "normalizedName": "ecuador",
    "iso3": "ECU",
    "population": {
      "year": 2024,
      "value": 18135478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 124676074700
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5126558399741
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2698000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "ee": {
    "name": "Estonia",
    "normalizedName": "estonia",
    "iso3": "EST",
    "population": {
      "year": 2024,
      "value": 1372341
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43130419829.35
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.148164473251
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1441919732.77431
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "eesti": {
    "name": "Estonia",
    "normalizedName": "estonia",
    "iso3": "EST",
    "population": {
      "year": 2024,
      "value": 1372341
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43130419829.35
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.148164473251
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1441919732.77431
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "eesti vabariik": {
    "name": "Estonia",
    "normalizedName": "estonia",
    "iso3": "EST",
    "population": {
      "year": 2024,
      "value": 1372341
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43130419829.35
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.148164473251
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1441919732.77431
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "eg": {
    "name": "Egypt, Arab Rep.",
    "normalizedName": "egypt arab rep",
    "iso3": "EGY",
    "population": {
      "year": 2024,
      "value": 116538258
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 389059911003.566
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.5624789967949
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2396211163.82267
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 836000
    }
  },
  "egypt": {
    "name": "Egypt, Arab Rep.",
    "normalizedName": "egypt arab rep",
    "iso3": "EGY",
    "population": {
      "year": 2024,
      "value": 116538258
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 389059911003.566
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.5624789967949
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2396211163.82267
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 836000
    }
  },
  "egypt arab rep": {
    "name": "Egypt, Arab Rep.",
    "normalizedName": "egypt arab rep",
    "iso3": "EGY",
    "population": {
      "year": 2024,
      "value": 116538258
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 389059911003.566
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.5624789967949
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2396211163.82267
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 836000
    }
  },
  "eire": {
    "name": "Ireland",
    "normalizedName": "ireland",
    "iso3": "IRL",
    "population": {
      "year": 2024,
      "value": 5395790
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 609157459747.205
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.6325795420542
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1330503579.37914
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "el salvador": {
    "name": "El Salvador",
    "normalizedName": "el salvador",
    "iso3": "SLV",
    "population": {
      "year": 2024,
      "value": 6338193
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 35364960000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4383118205139
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 425200000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "ellada": {
    "name": "Greece",
    "normalizedName": "greece",
    "iso3": "GRC",
    "population": {
      "year": 2024,
      "value": 10405134
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 256238371778.118
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 14.9985220031197
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8021963044.4518
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 147000
    }
  },
  "ellan vannin": {
    "name": "Isle of Man",
    "normalizedName": "isle of man",
    "iso3": "IMN",
    "population": {
      "year": 2024,
      "value": 84160
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 7431257410.92713
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 6.93646402700019
    }
  },
  "emirates": {
    "name": "United Arab Emirates",
    "normalizedName": "united arab emirates",
    "iso3": "ARE",
    "population": {
      "year": 2024,
      "value": 10986400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 552324846834.581
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.3292859984628
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 22755071477.1954
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 63000
    }
  },
  "equatorial guinea": {
    "name": "Equatorial Guinea",
    "normalizedName": "equatorial guinea",
    "iso3": "GNQ",
    "population": {
      "year": 2024,
      "value": 1892516
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12765777677.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 45.7526505675476
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 113135237.554975
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "er": {
    "name": "Eritrea",
    "normalizedName": "eritrea",
    "iso3": "ERI",
    "population": {
      "year": 2024,
      "value": 3535603
    },
    "gdpCurrentUsd": {
      "year": 2011,
      "value": 2065001626.01626
    },
    "industryShareOfGdp": {
      "year": 2009,
      "value": 21.8193391437224
    },
    "militaryExpenditureUsd": {
      "year": 2003,
      "value": 181583668.998912
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 202000
    }
  },
  "eritrea": {
    "name": "Eritrea",
    "normalizedName": "eritrea",
    "iso3": "ERI",
    "population": {
      "year": 2024,
      "value": 3535603
    },
    "gdpCurrentUsd": {
      "year": 2011,
      "value": 2065001626.01626
    },
    "industryShareOfGdp": {
      "year": 2009,
      "value": 21.8193391437224
    },
    "militaryExpenditureUsd": {
      "year": 2003,
      "value": 181583668.998912
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 202000
    }
  },
  "ertra": {
    "name": "Eritrea",
    "normalizedName": "eritrea",
    "iso3": "ERI",
    "population": {
      "year": 2024,
      "value": 3535603
    },
    "gdpCurrentUsd": {
      "year": 2011,
      "value": 2065001626.01626
    },
    "industryShareOfGdp": {
      "year": 2009,
      "value": 21.8193391437224
    },
    "militaryExpenditureUsd": {
      "year": 2003,
      "value": 181583668.998912
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 202000
    }
  },
  "es": {
    "name": "Spain",
    "normalizedName": "spain",
    "iso3": "ESP",
    "population": {
      "year": 2024,
      "value": 48848840
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1725671652742.19
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.4537517327028
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24615397928.7413
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 199000
    }
  },
  "estado libre asociado de puerto rico": {
    "name": "Puerto Rico (US)",
    "normalizedName": "puerto rico us",
    "iso3": "PRI",
    "population": {
      "year": 2024,
      "value": 3203295
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 126029527033.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 47.1610117080772
    }
  },
  "estado plurinacional de bolivia": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "estados unidos mexicanos": {
    "name": "Mexico",
    "normalizedName": "mexico",
    "iso3": "MEX",
    "population": {
      "year": 2024,
      "value": 130861007
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1856365616165.94
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.7777432689428
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16726425452.0934
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 341000
    }
  },
  "estonia": {
    "name": "Estonia",
    "normalizedName": "estonia",
    "iso3": "EST",
    "population": {
      "year": 2024,
      "value": 1372341
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43130419829.35
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.148164473251
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1441919732.77431
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "eswatini": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "et": {
    "name": "Ethiopia",
    "normalizedName": "ethiopia",
    "iso3": "ETH",
    "population": {
      "year": 2024,
      "value": 132059767
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 149740297952.986
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.3549716564031
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 921665263.86463
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 138000
    }
  },
  "ethiopia": {
    "name": "Ethiopia",
    "normalizedName": "ethiopia",
    "iso3": "ETH",
    "population": {
      "year": 2024,
      "value": 132059767
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 149740297952.986
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.3549716564031
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 921665263.86463
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 138000
    }
  },
  "euro area": {
    "name": "Euro area",
    "normalizedName": "euro area",
    "iso3": "EMU",
    "population": {
      "year": 2024,
      "value": 351161936
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16485444160371
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.7420971601577
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 286199183662.139
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1456000
    }
  },
  "europe and central asia": {
    "name": "Europe & Central Asia",
    "normalizedName": "europe and central asia",
    "iso3": "ECS",
    "population": {
      "year": 2024,
      "value": 928263208
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29291828957768.8
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.9337441546898
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 719051892986.165
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5005000
    }
  },
  "europe and central asia excluding high income": {
    "name": "Europe & Central Asia (excluding high income)",
    "normalizedName": "europe and central asia excluding high income",
    "iso3": "ECA",
    "population": {
      "year": 2024,
      "value": 250281521
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2451180144505.47
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.6498664572621
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 102768765248.405
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1442000
    }
  },
  "europe and central asia ida and ibrd countries": {
    "name": "Europe & Central Asia (IDA & IBRD countries)",
    "normalizedName": "europe and central asia ida and ibrd countries",
    "iso3": "TEC",
    "population": {
      "year": 2024,
      "value": 459734030
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6131674441421.64
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.879321081441
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 302411388491.793
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3270000
    }
  },
  "european union": {
    "name": "European Union",
    "normalizedName": "european union",
    "iso3": "EUU",
    "population": {
      "year": 2024,
      "value": 450228188
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19497115588443.6
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.2723760079881
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 368504310504.385
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1913000
    }
  },
  "f r erne": {
    "name": "Faroe Islands",
    "normalizedName": "faroe islands",
    "iso3": "FRO",
    "population": {
      "year": 2024,
      "value": 54681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4052937169.76536
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.2998185585605
    }
  },
  "f royar": {
    "name": "Faroe Islands",
    "normalizedName": "faroe islands",
    "iso3": "FRO",
    "population": {
      "year": 2024,
      "value": 54681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4052937169.76536
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.2998185585605
    }
  },
  "faroe islands": {
    "name": "Faroe Islands",
    "normalizedName": "faroe islands",
    "iso3": "FRO",
    "population": {
      "year": 2024,
      "value": 54681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4052937169.76536
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.2998185585605
    }
  },
  "federal democratic republic of ethiopia": {
    "name": "Ethiopia",
    "normalizedName": "ethiopia",
    "iso3": "ETH",
    "population": {
      "year": 2024,
      "value": 132059767
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 149740297952.986
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.3549716564031
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 921665263.86463
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 138000
    }
  },
  "federal democratic republic of nepal": {
    "name": "Nepal",
    "normalizedName": "nepal",
    "iso3": "NPL",
    "population": {
      "year": 2024,
      "value": 29651054
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 42914268286.7109
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.4245020172191
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 426517834.461529
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 112000
    }
  },
  "federal republic of germany": {
    "name": "Germany",
    "normalizedName": "germany",
    "iso3": "DEU",
    "population": {
      "year": 2024,
      "value": 83516593
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4685592577804.69
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6229541900267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 88458476389.5109
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 183000
    }
  },
  "federal republic of nigeria": {
    "name": "Nigeria",
    "normalizedName": "nigeria",
    "iso3": "NGA",
    "population": {
      "year": 2024,
      "value": 232679478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 252261880141.151
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.1967486361818
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1133303623.27648
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 223000
    }
  },
  "federal republic of somalia": {
    "name": "Somalia, Fed. Rep.",
    "normalizedName": "somalia fed rep",
    "iso3": "SOM",
    "population": {
      "year": 2024,
      "value": 19009151
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11967000000
    },
    "industryShareOfGdp": {
      "year": 1986,
      "value": 9.65642836480582
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201854000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 14000
    }
  },
  "federated states of micronesia": {
    "name": "Micronesia, Fed. Sts.",
    "normalizedName": "micronesia fed sts",
    "iso3": "FSM",
    "population": {
      "year": 2024,
      "value": 113160
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 471425099.488675
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 4.99334889583356
    }
  },
  "federation of saint christopher and nevis": {
    "name": "St. Kitts and Nevis",
    "normalizedName": "st kitts and nevis",
    "iso3": "KNA",
    "population": {
      "year": 2024,
      "value": 46843
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1122388888.88889
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.8513587091026
    }
  },
  "federative republic of brazil": {
    "name": "Brazil",
    "normalizedName": "brazil",
    "iso3": "BRA",
    "population": {
      "year": 2024,
      "value": 211998573
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2185821648943.86
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9406935313888
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 20947723265.0291
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 762000
    }
  },
  "fi": {
    "name": "Finland",
    "normalizedName": "finland",
    "iso3": "FIN",
    "population": {
      "year": 2024,
      "value": 5619911
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 298696961297.656
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7842138257665
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6987848067.30834
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "fiji": {
    "name": "Fiji",
    "normalizedName": "fiji",
    "iso3": "FJI",
    "population": {
      "year": 2024,
      "value": 928784
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5968125909.27126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4638965835642
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 77638335.6893706
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "fiji ganarajya": {
    "name": "Fiji",
    "normalizedName": "fiji",
    "iso3": "FJI",
    "population": {
      "year": 2024,
      "value": 928784
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5968125909.27126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4638965835642
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 77638335.6893706
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "finland": {
    "name": "Finland",
    "normalizedName": "finland",
    "iso3": "FIN",
    "population": {
      "year": 2024,
      "value": 5619911
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 298696961297.656
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7842138257665
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6987848067.30834
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "fj": {
    "name": "Fiji",
    "normalizedName": "fiji",
    "iso3": "FJI",
    "population": {
      "year": 2024,
      "value": 928784
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5968125909.27126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4638965835642
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 77638335.6893706
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "fm": {
    "name": "Micronesia, Fed. Sts.",
    "normalizedName": "micronesia fed sts",
    "iso3": "FSM",
    "population": {
      "year": 2024,
      "value": 113160
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 471425099.488675
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 4.99334889583356
    }
  },
  "fo": {
    "name": "Faroe Islands",
    "normalizedName": "faroe islands",
    "iso3": "FRO",
    "population": {
      "year": 2024,
      "value": 54681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4052937169.76536
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.2998185585605
    }
  },
  "fr": {
    "name": "France",
    "normalizedName": "france",
    "iso3": "FRA",
    "population": {
      "year": 2024,
      "value": 68551653
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3160442622465.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.2101481972036
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64675015306.1997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 304000
    }
  },
  "fragile and conflict affected situations": {
    "name": "Fragile and conflict affected situations",
    "normalizedName": "fragile and conflict affected situations",
    "iso3": "FCS",
    "population": {
      "year": 2024,
      "value": 1081767572
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1652895518697.74
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 86326624274.3414
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3292000
    }
  },
  "france": {
    "name": "France",
    "normalizedName": "france",
    "iso3": "FRA",
    "population": {
      "year": 2024,
      "value": 68551653
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3160442622465.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.2101481972036
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64675015306.1997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 304000
    }
  },
  "french polynesia": {
    "name": "French Polynesia",
    "normalizedName": "french polynesia",
    "iso3": "PYF",
    "population": {
      "year": 2024,
      "value": 281807
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6323716355.05009
    },
    "industryShareOfGdp": {
      "year": 2020,
      "value": 10.646123379638
    }
  },
  "french republic": {
    "name": "France",
    "normalizedName": "france",
    "iso3": "FRA",
    "population": {
      "year": 2024,
      "value": 68551653
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3160442622465.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.2101481972036
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64675015306.1997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 304000
    }
  },
  "furstentum liechtenstein": {
    "name": "Liechtenstein",
    "normalizedName": "liechtenstein",
    "iso3": "LIE",
    "population": {
      "year": 2024,
      "value": 40450
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 8239379403.22096
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 39.1138727542888
    }
  },
  "ga": {
    "name": "Gabon",
    "normalizedName": "gabon",
    "iso3": "GAB",
    "population": {
      "year": 2024,
      "value": 2538952
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 20895684425.6752
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 52.9002411654134
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 319095920.726509
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "gabon": {
    "name": "Gabon",
    "normalizedName": "gabon",
    "iso3": "GAB",
    "population": {
      "year": 2024,
      "value": 2538952
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 20895684425.6752
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 52.9002411654134
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 319095920.726509
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "gabonese republic": {
    "name": "Gabon",
    "normalizedName": "gabon",
    "iso3": "GAB",
    "population": {
      "year": 2024,
      "value": 2538952
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 20895684425.6752
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 52.9002411654134
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 319095920.726509
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "gabuuti": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "gabuutih ummuuno": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "gambia": {
    "name": "Gambia, The",
    "normalizedName": "gambia the",
    "iso3": "GMB",
    "population": {
      "year": 2024,
      "value": 2759988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2404888749.21907
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.3332836096686
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 14433677.7042713
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "gambia the": {
    "name": "Gambia, The",
    "normalizedName": "gambia the",
    "iso3": "GMB",
    "population": {
      "year": 2024,
      "value": 2759988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2404888749.21907
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.3332836096686
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 14433677.7042713
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "gb": {
    "name": "United Kingdom",
    "normalizedName": "united kingdom",
    "iso3": "GBR",
    "population": {
      "year": 2024,
      "value": 69226000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3686033044482.13
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.1246523065486
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 81763173069.6744
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 153000
    }
  },
  "gd": {
    "name": "Grenada",
    "normalizedName": "grenada",
    "iso3": "GRD",
    "population": {
      "year": 2024,
      "value": 117207
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1371918518.51852
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.162330124346
    }
  },
  "ge": {
    "name": "Georgia",
    "normalizedName": "georgia",
    "iso3": "GEO",
    "population": {
      "year": 2024,
      "value": 3699557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 34189423544.9955
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.5837398345335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 615864045.59285
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 26000
    }
  },
  "georgia": {
    "name": "Georgia",
    "normalizedName": "georgia",
    "iso3": "GEO",
    "population": {
      "year": 2024,
      "value": 3699557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 34189423544.9955
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.5837398345335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 615864045.59285
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 26000
    }
  },
  "germany": {
    "name": "Germany",
    "normalizedName": "germany",
    "iso3": "DEU",
    "population": {
      "year": 2024,
      "value": 83516593
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4685592577804.69
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6229541900267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 88458476389.5109
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 183000
    }
  },
  "gh": {
    "name": "Ghana",
    "normalizedName": "ghana",
    "iso3": "GHA",
    "population": {
      "year": 2024,
      "value": 34427414
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 82308110386.4641
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.519769781916
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 268736705.433852
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "ghana": {
    "name": "Ghana",
    "normalizedName": "ghana",
    "iso3": "GHA",
    "population": {
      "year": 2024,
      "value": 34427414
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 82308110386.4641
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.519769781916
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 268736705.433852
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "gi": {
    "name": "Gibraltar",
    "normalizedName": "gibraltar",
    "iso3": "GIB",
    "population": {
      "year": 2024,
      "value": 39329
    }
  },
  "gibraltar": {
    "name": "Gibraltar",
    "normalizedName": "gibraltar",
    "iso3": "GIB",
    "population": {
      "year": 2024,
      "value": 39329
    }
  },
  "gl": {
    "name": "Greenland",
    "normalizedName": "greenland",
    "iso3": "GRL",
    "population": {
      "year": 2024,
      "value": 56836
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 3326543974.39193
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 18.4467840952227
    }
  },
  "gm": {
    "name": "Gambia, The",
    "normalizedName": "gambia the",
    "iso3": "GMB",
    "population": {
      "year": 2024,
      "value": 2759988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2404888749.21907
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.3332836096686
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 14433677.7042713
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "gn": {
    "name": "Guinea",
    "normalizedName": "guinea",
    "iso3": "GIN",
    "population": {
      "year": 2024,
      "value": 14754785
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25008678293.4084
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1163848517075
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 562455950.499682
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "gonoprojatontri bangladesh": {
    "name": "Bangladesh",
    "normalizedName": "bangladesh",
    "iso3": "BGD",
    "population": {
      "year": 2024,
      "value": 173562364
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 450119432068.852
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.0971743458877
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4034561892.72044
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 227000
    }
  },
  "gq": {
    "name": "Equatorial Guinea",
    "normalizedName": "equatorial guinea",
    "iso3": "GNQ",
    "population": {
      "year": 2024,
      "value": 1892516
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12765777677.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 45.7526505675476
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 113135237.554975
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "gr": {
    "name": "Greece",
    "normalizedName": "greece",
    "iso3": "GRC",
    "population": {
      "year": 2024,
      "value": 10405134
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 256238371778.118
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 14.9985220031197
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8021963044.4518
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 147000
    }
  },
  "gr nland": {
    "name": "Greenland",
    "normalizedName": "greenland",
    "iso3": "GRL",
    "population": {
      "year": 2024,
      "value": 56836
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 3326543974.39193
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 18.4467840952227
    }
  },
  "grand duche de luxembourg": {
    "name": "Luxembourg",
    "normalizedName": "luxembourg",
    "iso3": "LUX",
    "population": {
      "year": 2024,
      "value": 677012
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 93279851863.4062
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.65986766346083
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 871643141.196422
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "grand duchy of luxembourg": {
    "name": "Luxembourg",
    "normalizedName": "luxembourg",
    "iso3": "LUX",
    "population": {
      "year": 2024,
      "value": 677012
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 93279851863.4062
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.65986766346083
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 871643141.196422
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "great britain": {
    "name": "United Kingdom",
    "normalizedName": "united kingdom",
    "iso3": "GBR",
    "population": {
      "year": 2024,
      "value": 69226000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3686033044482.13
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.1246523065486
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 81763173069.6744
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 153000
    }
  },
  "greece": {
    "name": "Greece",
    "normalizedName": "greece",
    "iso3": "GRC",
    "population": {
      "year": 2024,
      "value": 10405134
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 256238371778.118
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 14.9985220031197
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8021963044.4518
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 147000
    }
  },
  "greenland": {
    "name": "Greenland",
    "normalizedName": "greenland",
    "iso3": "GRL",
    "population": {
      "year": 2024,
      "value": 56836
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 3326543974.39193
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 18.4467840952227
    }
  },
  "grenada": {
    "name": "Grenada",
    "normalizedName": "grenada",
    "iso3": "GRD",
    "population": {
      "year": 2024,
      "value": 117207
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1371918518.51852
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.162330124346
    }
  },
  "gro herzogtum luxemburg": {
    "name": "Luxembourg",
    "normalizedName": "luxembourg",
    "iso3": "LUX",
    "population": {
      "year": 2024,
      "value": 677012
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 93279851863.4062
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.65986766346083
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 871643141.196422
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "groussherzogtum letzebuerg": {
    "name": "Luxembourg",
    "normalizedName": "luxembourg",
    "iso3": "LUX",
    "population": {
      "year": 2024,
      "value": 677012
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 93279851863.4062
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.65986766346083
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 871643141.196422
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "gt": {
    "name": "Guatemala",
    "normalizedName": "guatemala",
    "iso3": "GTM",
    "population": {
      "year": 2024,
      "value": 18406359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113199581158.203
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.7347298279081
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 415185334.034068
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 43000
    }
  },
  "gu": {
    "name": "Guam",
    "normalizedName": "guam",
    "iso3": "GUM",
    "population": {
      "year": 2024,
      "value": 167777
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 6910000000
    }
  },
  "guahan": {
    "name": "Guam",
    "normalizedName": "guam",
    "iso3": "GUM",
    "population": {
      "year": 2024,
      "value": 167777
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 6910000000
    }
  },
  "guam": {
    "name": "Guam",
    "normalizedName": "guam",
    "iso3": "GUM",
    "population": {
      "year": 2024,
      "value": 167777
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 6910000000
    }
  },
  "guatemala": {
    "name": "Guatemala",
    "normalizedName": "guatemala",
    "iso3": "GTM",
    "population": {
      "year": 2024,
      "value": 18406359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113199581158.203
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.7347298279081
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 415185334.034068
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 43000
    }
  },
  "guinea": {
    "name": "Guinea",
    "normalizedName": "guinea",
    "iso3": "GIN",
    "population": {
      "year": 2024,
      "value": 14754785
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25008678293.4084
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1163848517075
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 562455950.499682
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "guinea bissau": {
    "name": "Guinea-Bissau",
    "normalizedName": "guinea bissau",
    "iso3": "GNB",
    "population": {
      "year": 2024,
      "value": 2201352
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2218393804.54798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.6143788633346
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 25292392.1705683
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "guyana": {
    "name": "Guyana",
    "normalizedName": "guyana",
    "iso3": "GUY",
    "population": {
      "year": 2024,
      "value": 831087
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24662709832.1343
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 76.0337794804727
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201841558.938087
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "gw": {
    "name": "Guinea-Bissau",
    "normalizedName": "guinea bissau",
    "iso3": "GNB",
    "population": {
      "year": 2024,
      "value": 2201352
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2218393804.54798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.6143788633346
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 25292392.1705683
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "gy": {
    "name": "Guyana",
    "normalizedName": "guyana",
    "iso3": "GUY",
    "population": {
      "year": 2024,
      "value": 831087
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24662709832.1343
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 76.0337794804727
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201841558.938087
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "haiti": {
    "name": "Haiti",
    "normalizedName": "haiti",
    "iso3": "HTI",
    "population": {
      "year": 2024,
      "value": 11772557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25224154990.7946
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.3589256118432
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 19751091.2623219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "hashemite kingdom of jordan": {
    "name": "Jordan",
    "normalizedName": "jordan",
    "iso3": "JOR",
    "population": {
      "year": 2024,
      "value": 11552876
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53352289577.4648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1350172397528
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2560281690.14085
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 116000
    }
  },
  "hayastan": {
    "name": "Armenia",
    "normalizedName": "armenia",
    "iso3": "ARM",
    "population": {
      "year": 2024,
      "value": 3033500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25955275380.0321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.8570663651858
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1418011710.7943
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "heavily indebted poor countries hipc": {
    "name": "Heavily indebted poor countries (HIPC)",
    "normalizedName": "heavily indebted poor countries hipc",
    "iso3": "HPC",
    "population": {
      "year": 2024,
      "value": 941413026
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1145111349262.57
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.5724499367574
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 13443993258.2142
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1411000
    }
  },
  "hellenic republic": {
    "name": "Greece",
    "normalizedName": "greece",
    "iso3": "GRC",
    "population": {
      "year": 2024,
      "value": 10405134
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 256238371778.118
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 14.9985220031197
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8021963044.4518
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 147000
    }
  },
  "hk": {
    "name": "Hong Kong SAR, China",
    "normalizedName": "hong kong sar china",
    "iso3": "HKG",
    "population": {
      "year": 2024,
      "value": 7524100
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 406863396487.342
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 6.19613151610629
    }
  },
  "hn": {
    "name": "Honduras",
    "normalizedName": "honduras",
    "iso3": "HND",
    "population": {
      "year": 2024,
      "value": 10825703
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37093565854.0437
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.1259397552196
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 581271651.183095
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "holland": {
    "name": "Netherlands",
    "normalizedName": "netherlands",
    "iso3": "NLD",
    "population": {
      "year": 2024,
      "value": 17993485
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1214927698572.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5234908357454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23179211260.1708
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "honduras": {
    "name": "Honduras",
    "normalizedName": "honduras",
    "iso3": "HND",
    "population": {
      "year": 2024,
      "value": 10825703
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37093565854.0437
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.1259397552196
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 581271651.183095
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "hong kong": {
    "name": "Hong Kong SAR, China",
    "normalizedName": "hong kong sar china",
    "iso3": "HKG",
    "population": {
      "year": 2024,
      "value": 7524100
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 406863396487.342
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 6.19613151610629
    }
  },
  "hong kong sar china": {
    "name": "Hong Kong SAR, China",
    "normalizedName": "hong kong sar china",
    "iso3": "HKG",
    "population": {
      "year": 2024,
      "value": 7524100
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 406863396487.342
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 6.19613151610629
    }
  },
  "hong kong special administrative region of the peoples republic of china": {
    "name": "Hong Kong SAR, China",
    "normalizedName": "hong kong sar china",
    "iso3": "HKG",
    "population": {
      "year": 2024,
      "value": 7524100
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 406863396487.342
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 6.19613151610629
    }
  },
  "hr": {
    "name": "Croatia",
    "normalizedName": "croatia",
    "iso3": "HRV",
    "population": {
      "year": 2024,
      "value": 3866200
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 92983810328.9088
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.1915825783267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1629055602.0691
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "hrvatska": {
    "name": "Croatia",
    "normalizedName": "croatia",
    "iso3": "HRV",
    "population": {
      "year": 2024,
      "value": 3866200
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 92983810328.9088
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.1915825783267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1629055602.0691
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "ht": {
    "name": "Haiti",
    "normalizedName": "haiti",
    "iso3": "HTI",
    "population": {
      "year": 2024,
      "value": 11772557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25224154990.7946
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.3589256118432
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 19751091.2623219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "hu": {
    "name": "Hungary",
    "normalizedName": "hungary",
    "iso3": "HUN",
    "population": {
      "year": 2024,
      "value": 9562065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 222722738925.641
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.693891331248
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4734698455.68824
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 46000
    }
  },
  "hungary": {
    "name": "Hungary",
    "normalizedName": "hungary",
    "iso3": "HUN",
    "population": {
      "year": 2024,
      "value": 9562065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 222722738925.641
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.693891331248
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4734698455.68824
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 46000
    }
  },
  "ibrd only": {
    "name": "IBRD only",
    "normalizedName": "ibrd only",
    "iso3": "IBD",
    "population": {
      "year": 2024,
      "value": 4979421568
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 40930410371533.4
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.1223319804589
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 854403816848.236
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16353000
    }
  },
  "iceland": {
    "name": "Iceland",
    "normalizedName": "iceland",
    "iso3": "ISL",
    "population": {
      "year": 2024,
      "value": 386506
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 33255181468.9382
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0940830059377
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "id": {
    "name": "Indonesia",
    "normalizedName": "indonesia",
    "iso3": "IDN",
    "population": {
      "year": 2024,
      "value": 283487931
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1396300098190.97
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.3184857249869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 11042843809.9082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 676000
    }
  },
  "ida and ibrd total": {
    "name": "IDA & IBRD total",
    "normalizedName": "ida and ibrd total",
    "iso3": "IBT",
    "population": {
      "year": 2024,
      "value": 6926222113
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43823204664493.9
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.6934790233352
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 894638689950.658
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20871000
    }
  },
  "ida blend": {
    "name": "IDA blend",
    "normalizedName": "ida blend",
    "iso3": "IDB",
    "population": {
      "year": 2024,
      "value": 676957651
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1117411942661.72
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.1473560382595
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 14345870416.2064
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1397000
    }
  },
  "ida only": {
    "name": "IDA only",
    "normalizedName": "ida only",
    "iso3": "IDX",
    "population": {
      "year": 2024,
      "value": 1269842894
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1775382350298.79
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.3695548629941
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 25889002686.216
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3121000
    }
  },
  "ida total": {
    "name": "IDA total",
    "normalizedName": "ida total",
    "iso3": "IDA",
    "population": {
      "year": 2024,
      "value": 1946800545
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2892794292960.5
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5817586657965
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 40234873102.4224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4518000
    }
  },
  "ie": {
    "name": "Ireland",
    "normalizedName": "ireland",
    "iso3": "IRL",
    "population": {
      "year": 2024,
      "value": 5395790
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 609157459747.205
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.6325795420542
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1330503579.37914
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "il": {
    "name": "Israel",
    "normalizedName": "israel",
    "iso3": "ISR",
    "population": {
      "year": 2024,
      "value": 9974400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 540379921261.681
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3458552066585
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46505298369.3376
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 178000
    }
  },
  "ilankai": {
    "name": "Sri Lanka",
    "normalizedName": "sri lanka",
    "iso3": "LKA",
    "population": {
      "year": 2024,
      "value": 21916000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 98963185509.6499
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5288051289463
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1333312353.41663
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 317000
    }
  },
  "im": {
    "name": "Isle of Man",
    "normalizedName": "isle of man",
    "iso3": "IMN",
    "population": {
      "year": 2024,
      "value": 84160
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 7431257410.92713
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 6.93646402700019
    }
  },
  "in": {
    "name": "India",
    "normalizedName": "india",
    "iso3": "IND",
    "population": {
      "year": 2024,
      "value": 1450935791
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3909891533858.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.6285041297852
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 86125976248.5524
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3068000
    }
  },
  "independen stet bilong papua niugini": {
    "name": "Papua New Guinea",
    "normalizedName": "papua new guinea",
    "iso3": "PNG",
    "population": {
      "year": 2024,
      "value": 10576502
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 31800428265.5246
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 36.2878065224517
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91005056.1232259
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "independent and sovereign republic of kiribati": {
    "name": "Kiribati",
    "normalizedName": "kiribati",
    "iso3": "KIR",
    "population": {
      "year": 2024,
      "value": 134518
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 307862564.489711
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 11.4550652843384
    }
  },
  "independent state of papua new guinea": {
    "name": "Papua New Guinea",
    "normalizedName": "papua new guinea",
    "iso3": "PNG",
    "population": {
      "year": 2024,
      "value": 10576502
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 31800428265.5246
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 36.2878065224517
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91005056.1232259
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "independent state of samoa": {
    "name": "Samoa",
    "normalizedName": "samoa",
    "iso3": "WSM",
    "population": {
      "year": 2024,
      "value": 218019
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1175749785.65113
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.5838860006744
    }
  },
  "india": {
    "name": "India",
    "normalizedName": "india",
    "iso3": "IND",
    "population": {
      "year": 2024,
      "value": 1450935791
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3909891533858.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.6285041297852
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 86125976248.5524
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3068000
    }
  },
  "indonesia": {
    "name": "Indonesia",
    "normalizedName": "indonesia",
    "iso3": "IDN",
    "population": {
      "year": 2024,
      "value": 283487931
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1396300098190.97
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.3184857249869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 11042843809.9082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 676000
    }
  },
  "iq": {
    "name": "Iraq",
    "normalizedName": "iraq",
    "iso3": "IRQ",
    "population": {
      "year": 2024,
      "value": 46042015
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 279641257615.385
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 51.5717701751509
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6178546529.67549
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 459000
    }
  },
  "ir": {
    "name": "Iran, Islamic Rep.",
    "normalizedName": "iran islamic rep",
    "iso3": "IRN",
    "population": {
      "year": 2024,
      "value": 91567738
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 475252089215.416
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.0697232843721
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7891903306.81818
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 650000
    }
  },
  "iran": {
    "name": "Iran, Islamic Rep.",
    "normalizedName": "iran islamic rep",
    "iso3": "IRN",
    "population": {
      "year": 2024,
      "value": 91567738
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 475252089215.416
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.0697232843721
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7891903306.81818
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 650000
    }
  },
  "iran islamic rep": {
    "name": "Iran, Islamic Rep.",
    "normalizedName": "iran islamic rep",
    "iso3": "IRN",
    "population": {
      "year": 2024,
      "value": 91567738
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 475252089215.416
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.0697232843721
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7891903306.81818
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 650000
    }
  },
  "iran islamic republic of": {
    "name": "Iran, Islamic Rep.",
    "normalizedName": "iran islamic rep",
    "iso3": "IRN",
    "population": {
      "year": 2024,
      "value": 91567738
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 475252089215.416
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.0697232843721
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7891903306.81818
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 650000
    }
  },
  "iraq": {
    "name": "Iraq",
    "normalizedName": "iraq",
    "iso3": "IRQ",
    "population": {
      "year": 2024,
      "value": 46042015
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 279641257615.385
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 51.5717701751509
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6178546529.67549
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 459000
    }
  },
  "ireland": {
    "name": "Ireland",
    "normalizedName": "ireland",
    "iso3": "IRL",
    "population": {
      "year": 2024,
      "value": 5395790
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 609157459747.205
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.6325795420542
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1330503579.37914
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "iritriya": {
    "name": "Eritrea",
    "normalizedName": "eritrea",
    "iso3": "ERI",
    "population": {
      "year": 2024,
      "value": 3535603
    },
    "gdpCurrentUsd": {
      "year": 2011,
      "value": 2065001626.01626
    },
    "industryShareOfGdp": {
      "year": 2009,
      "value": 21.8193391437224
    },
    "militaryExpenditureUsd": {
      "year": 2003,
      "value": 181583668.998912
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 202000
    }
  },
  "is": {
    "name": "Iceland",
    "normalizedName": "iceland",
    "iso3": "ISL",
    "population": {
      "year": 2024,
      "value": 386506
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 33255181468.9382
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0940830059377
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "islami jumhuriyaeh pakistan": {
    "name": "Pakistan",
    "normalizedName": "pakistan",
    "iso3": "PAK",
    "population": {
      "year": 2024,
      "value": 251269164
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 371570000121.266
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.2457551236068
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10165952756.2448
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 943000
    }
  },
  "islamic republic of afghanistan": {
    "name": "Afghanistan",
    "normalizedName": "afghanistan",
    "iso3": "AFG",
    "population": {
      "year": 2024,
      "value": 42647492
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 17152234636.8715
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 13.4498227120978
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 278250788.014927
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 165000
    }
  },
  "islamic republic of iran": {
    "name": "Iran, Islamic Rep.",
    "normalizedName": "iran islamic rep",
    "iso3": "IRN",
    "population": {
      "year": 2024,
      "value": 91567738
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 475252089215.416
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.0697232843721
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7891903306.81818
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 650000
    }
  },
  "islamic republic of mauritania": {
    "name": "Mauritania",
    "normalizedName": "mauritania",
    "iso3": "MRT",
    "population": {
      "year": 2024,
      "value": 5169395
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10908045686.8808
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.5052071100395
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 260059017.269229
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "islamic republic of pakistan": {
    "name": "Pakistan",
    "normalizedName": "pakistan",
    "iso3": "PAK",
    "population": {
      "year": 2024,
      "value": 251269164
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 371570000121.266
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.2457551236068
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10165952756.2448
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 943000
    }
  },
  "island": {
    "name": "Iceland",
    "normalizedName": "iceland",
    "iso3": "ISL",
    "population": {
      "year": 2024,
      "value": 386506
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 33255181468.9382
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0940830059377
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "isle of man": {
    "name": "Isle of Man",
    "normalizedName": "isle of man",
    "iso3": "IMN",
    "population": {
      "year": 2024,
      "value": 84160
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 7431257410.92713
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 6.93646402700019
    }
  },
  "israel": {
    "name": "Israel",
    "normalizedName": "israel",
    "iso3": "ISR",
    "population": {
      "year": 2024,
      "value": 9974400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 540379921261.681
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3458552066585
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46505298369.3376
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 178000
    }
  },
  "it": {
    "name": "Italy",
    "normalizedName": "italy",
    "iso3": "ITA",
    "population": {
      "year": 2024,
      "value": 58952704
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2380825077243.59
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.3316588315233
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 37964578316.9022
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 338000
    }
  },
  "italian republic": {
    "name": "Italy",
    "normalizedName": "italy",
    "iso3": "ITA",
    "population": {
      "year": 2024,
      "value": 58952704
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2380825077243.59
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.3316588315233
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 37964578316.9022
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 338000
    }
  },
  "italy": {
    "name": "Italy",
    "normalizedName": "italy",
    "iso3": "ITA",
    "population": {
      "year": 2024,
      "value": 58952704
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2380825077243.59
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.3316588315233
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 37964578316.9022
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 338000
    }
  },
  "ityoppya": {
    "name": "Ethiopia",
    "normalizedName": "ethiopia",
    "iso3": "ETH",
    "population": {
      "year": 2024,
      "value": 132059767
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 149740297952.986
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.3549716564031
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 921665263.86463
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 138000
    }
  },
  "ivory coast": {
    "name": "Cote d'Ivoire",
    "normalizedName": "cote divoire",
    "iso3": "CIV",
    "population": {
      "year": 2024,
      "value": 31934230
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 87113179149.284
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0438599104554
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 658353218.218127
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "jabuuti": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "jamaica": {
    "name": "Jamaica",
    "normalizedName": "jamaica",
    "iso3": "JAM",
    "population": {
      "year": 2024,
      "value": 2839175
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22014397089.7689
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4757796489003
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 262511269.974231
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "jamhuri ya kenya": {
    "name": "Kenya",
    "normalizedName": "kenya",
    "iso3": "KEN",
    "population": {
      "year": 2024,
      "value": 56432944
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 120339557905.932
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4676669412723
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1231306436.54642
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "jamhuri ya muungano wa tanzania": {
    "name": "Tanzania",
    "normalizedName": "tanzania",
    "iso3": "TZA",
    "population": {
      "year": 2024,
      "value": 68560157
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 78844405385.2195
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.5715529790176
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 920849885.868755
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "jamhuri ya uganda": {
    "name": "Uganda",
    "normalizedName": "uganda",
    "iso3": "UGA",
    "population": {
      "year": 2024,
      "value": 50015092
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53911907086.1525
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.8658125296098
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1116761828.70832
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 46000
    }
  },
  "jamhuuriyadda federaalka soomaaliya": {
    "name": "Somalia, Fed. Rep.",
    "normalizedName": "somalia fed rep",
    "iso3": "SOM",
    "population": {
      "year": 2024,
      "value": 19009151
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11967000000
    },
    "industryShareOfGdp": {
      "year": 1986,
      "value": 9.65642836480582
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201854000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 14000
    }
  },
  "jamhuuriyadda jabuuti": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "japan": {
    "name": "Japan",
    "normalizedName": "japan",
    "iso3": "JPN",
    "population": {
      "year": 2024,
      "value": 123975371
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4027597523550.58
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 28.6021835997719
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 55273904316.7083
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 261000
    }
  },
  "jm": {
    "name": "Jamaica",
    "normalizedName": "jamaica",
    "iso3": "JAM",
    "population": {
      "year": 2024,
      "value": 2839175
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22014397089.7689
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4757796489003
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 262511269.974231
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "jo": {
    "name": "Jordan",
    "normalizedName": "jordan",
    "iso3": "JOR",
    "population": {
      "year": 2024,
      "value": 11552876
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53352289577.4648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1350172397528
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2560281690.14085
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 116000
    }
  },
  "jomhuri ye eslami ye iran": {
    "name": "Iran, Islamic Rep.",
    "normalizedName": "iran islamic rep",
    "iso3": "IRN",
    "population": {
      "year": 2024,
      "value": 91567738
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 475252089215.416
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.0697232843721
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7891903306.81818
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 650000
    }
  },
  "jordan": {
    "name": "Jordan",
    "normalizedName": "jordan",
    "iso3": "JOR",
    "population": {
      "year": 2024,
      "value": 11552876
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53352289577.4648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1350172397528
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2560281690.14085
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 116000
    }
  },
  "jp": {
    "name": "Japan",
    "normalizedName": "japan",
    "iso3": "JPN",
    "population": {
      "year": 2024,
      "value": 123975371
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4027597523550.58
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 28.6021835997719
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 55273904316.7083
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 261000
    }
  },
  "jumhuriyat as sudan": {
    "name": "Sudan",
    "normalizedName": "sudan",
    "iso3": "SDN",
    "population": {
      "year": 2024,
      "value": 50448963
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49672435513.1126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.1519847472801
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 375212619.388697
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 144000
    }
  },
  "jumhuriyyat al iraq": {
    "name": "Iraq",
    "normalizedName": "iraq",
    "iso3": "IRQ",
    "population": {
      "year": 2024,
      "value": 46042015
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 279641257615.385
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 51.5717701751509
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6178546529.67549
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 459000
    }
  },
  "jumhuriyyat as sumal al fideraliyya": {
    "name": "Somalia, Fed. Rep.",
    "normalizedName": "somalia fed rep",
    "iso3": "SOM",
    "population": {
      "year": 2024,
      "value": 19009151
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11967000000
    },
    "industryShareOfGdp": {
      "year": 1986,
      "value": 9.65642836480582
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201854000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 14000
    }
  },
  "k br s": {
    "name": "Cyprus",
    "normalizedName": "cyprus",
    "iso3": "CYP",
    "population": {
      "year": 2024,
      "value": 1358282
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37634533331.8902
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.1357928688814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 598185755.607045
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "k br s cumhuriyeti": {
    "name": "Cyprus",
    "normalizedName": "cyprus",
    "iso3": "CYP",
    "population": {
      "year": 2024,
      "value": 1358282
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37634533331.8902
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.1357928688814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 598185755.607045
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "kazakhstan": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "ke": {
    "name": "Kenya",
    "normalizedName": "kenya",
    "iso3": "KEN",
    "population": {
      "year": 2024,
      "value": 56432944
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 120339557905.932
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4676669412723
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1231306436.54642
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "kenya": {
    "name": "Kenya",
    "normalizedName": "kenya",
    "iso3": "KEN",
    "population": {
      "year": 2024,
      "value": 56432944
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 120339557905.932
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4676669412723
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1231306436.54642
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "kg": {
    "name": "Kyrgyz Republic",
    "normalizedName": "kyrgyz republic",
    "iso3": "KGZ",
    "population": {
      "year": 2024,
      "value": 7221868
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17478259659.2625
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7426957796029
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 473046660.875227
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "kh": {
    "name": "Cambodia",
    "normalizedName": "cambodia",
    "iso3": "KHM",
    "population": {
      "year": 2024,
      "value": 17638801
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 46352647037.2406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 41.7506561774631
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 720543532.173392
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 191000
    }
  },
  "ki": {
    "name": "Kiribati",
    "normalizedName": "kiribati",
    "iso3": "KIR",
    "population": {
      "year": 2024,
      "value": 134518
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 307862564.489711
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 11.4550652843384
    }
  },
  "kingdom of bahrain": {
    "name": "Bahrain",
    "normalizedName": "bahrain",
    "iso3": "BHR",
    "population": {
      "year": 2024,
      "value": 1588670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 47109734308.5106
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.2903517348565
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1383973404.25532
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "kingdom of belgium": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "kingdom of bhutan": {
    "name": "Bhutan",
    "normalizedName": "bhutan",
    "iso3": "BTN",
    "population": {
      "year": 2024,
      "value": 791524
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 3012896789.24928
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 29.4044714570934
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 6000
    }
  },
  "kingdom of cambodia": {
    "name": "Cambodia",
    "normalizedName": "cambodia",
    "iso3": "KHM",
    "population": {
      "year": 2024,
      "value": 17638801
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 46352647037.2406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 41.7506561774631
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 720543532.173392
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 191000
    }
  },
  "kingdom of denmark": {
    "name": "Denmark",
    "normalizedName": "denmark",
    "iso3": "DNK",
    "population": {
      "year": 2024,
      "value": 5976992
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 424524722037.047
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.1417253330521
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 9958899778.69112
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "kingdom of eswatini": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "kingdom of lesotho": {
    "name": "Lesotho",
    "normalizedName": "lesotho",
    "iso3": "LSO",
    "population": {
      "year": 2024,
      "value": 2337423
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2271759454.51107
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.9373582742703
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36295976.9958149
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "kingdom of morocco": {
    "name": "Morocco",
    "normalizedName": "morocco",
    "iso3": "MAR",
    "population": {
      "year": 2024,
      "value": 38081173
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160610994054.734
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6379794827026
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5517924399.23385
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 246000
    }
  },
  "kingdom of norway": {
    "name": "Norway",
    "normalizedName": "norway",
    "iso3": "NOR",
    "population": {
      "year": 2024,
      "value": 5572279
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 483592648313.301
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9541773996335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10435320375.7091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "kingdom of saudi arabia": {
    "name": "Saudi Arabia",
    "normalizedName": "saudi arabia",
    "iso3": "SAU",
    "population": {
      "year": 2024,
      "value": 35300280
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1239804533333.33
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.9344380522779
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 80330666666.6667
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 282000
    }
  },
  "kingdom of spain": {
    "name": "Spain",
    "normalizedName": "spain",
    "iso3": "ESP",
    "population": {
      "year": 2024,
      "value": 48848840
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1725671652742.19
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.4537517327028
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24615397928.7413
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 199000
    }
  },
  "kingdom of sweden": {
    "name": "Sweden",
    "normalizedName": "sweden",
    "iso3": "SWE",
    "population": {
      "year": 2024,
      "value": 10569709
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 603715224265.798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.6861135924505
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 12040289402.7522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "kingdom of thailand": {
    "name": "Thailand",
    "normalizedName": "thailand",
    "iso3": "THA",
    "population": {
      "year": 2024,
      "value": 71668011
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 526517658841.684
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.1359776535892
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5522411647.48004
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 455000
    }
  },
  "kingdom of the netherlands": {
    "name": "Netherlands",
    "normalizedName": "netherlands",
    "iso3": "NLD",
    "population": {
      "year": 2024,
      "value": 17993485
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1214927698572.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5234908357454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23179211260.1708
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "kingdom of tonga": {
    "name": "Tonga",
    "normalizedName": "tonga",
    "iso3": "TON",
    "population": {
      "year": 2024,
      "value": 104175
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 591139749.44287
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 14.865250461644
    }
  },
  "kiribati": {
    "name": "Kiribati",
    "normalizedName": "kiribati",
    "iso3": "KIR",
    "population": {
      "year": 2024,
      "value": 134518
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 307862564.489711
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 11.4550652843384
    }
  },
  "km": {
    "name": "Comoros",
    "normalizedName": "comoros",
    "iso3": "COM",
    "population": {
      "year": 2024,
      "value": 866628
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1440991455.45188
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.55716190941501
    }
  },
  "kn": {
    "name": "St. Kitts and Nevis",
    "normalizedName": "st kitts and nevis",
    "iso3": "KNA",
    "population": {
      "year": 2024,
      "value": 46843
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1122388888.88889
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.8513587091026
    }
  },
  "kongeriget danmark": {
    "name": "Denmark",
    "normalizedName": "denmark",
    "iso3": "DNK",
    "population": {
      "year": 2024,
      "value": 5976992
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 424524722037.047
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.1417253330521
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 9958899778.69112
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "kongeriket noreg": {
    "name": "Norway",
    "normalizedName": "norway",
    "iso3": "NOR",
    "population": {
      "year": 2024,
      "value": 5572279
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 483592648313.301
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9541773996335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10435320375.7091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "kongeriket norge": {
    "name": "Norway",
    "normalizedName": "norway",
    "iso3": "NOR",
    "population": {
      "year": 2024,
      "value": 5572279
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 483592648313.301
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9541773996335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10435320375.7091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "konigreich belgien": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "koninkrijk belgie": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "konungariket sverige": {
    "name": "Sweden",
    "normalizedName": "sweden",
    "iso3": "SWE",
    "population": {
      "year": 2024,
      "value": 10569709
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 603715224265.798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.6861135924505
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 12040289402.7522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "korea dem peoples rep": {
    "name": "Korea, Dem. People's Rep.",
    "normalizedName": "korea dem peoples rep",
    "iso3": "PRK",
    "population": {
      "year": 2024,
      "value": 26498823
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1604444444.44444
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1469000
    }
  },
  "korea democratic peoples republic of": {
    "name": "Korea, Dem. People's Rep.",
    "normalizedName": "korea dem peoples rep",
    "iso3": "PRK",
    "population": {
      "year": 2024,
      "value": 26498823
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1604444444.44444
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1469000
    }
  },
  "korea rep": {
    "name": "Korea, Rep.",
    "normalizedName": "korea rep",
    "iso3": "KOR",
    "population": {
      "year": 2024,
      "value": 51751065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1875388209406.8
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9025438024037
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 47571318596.7228
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 569000
    }
  },
  "korea republic of": {
    "name": "Korea, Rep.",
    "normalizedName": "korea rep",
    "iso3": "KOR",
    "population": {
      "year": 2024,
      "value": 51751065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1875388209406.8
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9025438024037
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 47571318596.7228
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 569000
    }
  },
  "korsou": {
    "name": "Curacao",
    "normalizedName": "curacao",
    "iso3": "CUW",
    "population": {
      "year": 2024,
      "value": 155967
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3561178196.20713
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1862862941161
    }
  },
  "kosovo": {
    "name": "Kosovo",
    "normalizedName": "kosovo",
    "iso3": "XKX",
    "population": {
      "year": 2024,
      "value": 1594353
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11197246322.588
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.8029423102749
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 165554668.553169
    }
  },
  "kp": {
    "name": "Korea, Dem. People's Rep.",
    "normalizedName": "korea dem peoples rep",
    "iso3": "PRK",
    "population": {
      "year": 2024,
      "value": 26498823
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1604444444.44444
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1469000
    }
  },
  "kr": {
    "name": "Korea, Rep.",
    "normalizedName": "korea rep",
    "iso3": "KOR",
    "population": {
      "year": 2024,
      "value": 51751065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1875388209406.8
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9025438024037
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 47571318596.7228
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 569000
    }
  },
  "kuwait": {
    "name": "Kuwait",
    "normalizedName": "kuwait",
    "iso3": "KWT",
    "population": {
      "year": 2024,
      "value": 4897263
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160227273053.334
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 57.1268652520388
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7792925565.71038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "kw": {
    "name": "Kuwait",
    "normalizedName": "kuwait",
    "iso3": "KWT",
    "population": {
      "year": 2024,
      "value": 4897263
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160227273053.334
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 57.1268652520388
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7792925565.71038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "ky": {
    "name": "Cayman Islands",
    "normalizedName": "cayman islands",
    "iso3": "CYM",
    "population": {
      "year": 2024,
      "value": 74457
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 7241244269.45972
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 7.84424780332668
    }
  },
  "kypros": {
    "name": "Cyprus",
    "normalizedName": "cyprus",
    "iso3": "CYP",
    "population": {
      "year": 2024,
      "value": 1358282
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37634533331.8902
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.1357928688814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 598185755.607045
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "kyrgyz republic": {
    "name": "Kyrgyz Republic",
    "normalizedName": "kyrgyz republic",
    "iso3": "KGZ",
    "population": {
      "year": 2024,
      "value": 7221868
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17478259659.2625
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7426957796029
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 473046660.875227
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "kyrgyz respublikasy": {
    "name": "Kyrgyz Republic",
    "normalizedName": "kyrgyz republic",
    "iso3": "KGZ",
    "population": {
      "year": 2024,
      "value": 7221868
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17478259659.2625
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7426957796029
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 473046660.875227
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "kyrgyzstan": {
    "name": "Kyrgyz Republic",
    "normalizedName": "kyrgyz republic",
    "iso3": "KGZ",
    "population": {
      "year": 2024,
      "value": 7221868
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17478259659.2625
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7426957796029
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 473046660.875227
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "kz": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "la": {
    "name": "Lao PDR",
    "normalizedName": "lao pdr",
    "iso3": "LAO",
    "population": {
      "year": 2024,
      "value": 7769819
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16502933121.3379
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0463781785597
    },
    "militaryExpenditureUsd": {
      "year": 2013,
      "value": 22677713.1196136
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 129000
    }
  },
  "land curacao": {
    "name": "Curacao",
    "normalizedName": "curacao",
    "iso3": "CUW",
    "population": {
      "year": 2024,
      "value": 155967
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3561178196.20713
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1862862941161
    }
  },
  "lao": {
    "name": "Lao PDR",
    "normalizedName": "lao pdr",
    "iso3": "LAO",
    "population": {
      "year": 2024,
      "value": 7769819
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16502933121.3379
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0463781785597
    },
    "militaryExpenditureUsd": {
      "year": 2013,
      "value": 22677713.1196136
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 129000
    }
  },
  "lao pdr": {
    "name": "Lao PDR",
    "normalizedName": "lao pdr",
    "iso3": "LAO",
    "population": {
      "year": 2024,
      "value": 7769819
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16502933121.3379
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0463781785597
    },
    "militaryExpenditureUsd": {
      "year": 2013,
      "value": 22677713.1196136
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 129000
    }
  },
  "lao peoples democratic republic": {
    "name": "Lao PDR",
    "normalizedName": "lao pdr",
    "iso3": "LAO",
    "population": {
      "year": 2024,
      "value": 7769819
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16502933121.3379
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0463781785597
    },
    "militaryExpenditureUsd": {
      "year": 2013,
      "value": 22677713.1196136
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 129000
    }
  },
  "laos": {
    "name": "Lao PDR",
    "normalizedName": "lao pdr",
    "iso3": "LAO",
    "population": {
      "year": 2024,
      "value": 7769819
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16502933121.3379
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0463781785597
    },
    "militaryExpenditureUsd": {
      "year": 2013,
      "value": 22677713.1196136
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 129000
    }
  },
  "late demographic dividend": {
    "name": "Late-demographic dividend",
    "normalizedName": "late demographic dividend",
    "iso3": "LTE",
    "population": {
      "year": 2024,
      "value": 2328628339
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 29979152245112.6
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.1113217614521
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 604822247047.929
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9498000
    }
  },
  "latin america and caribbean": {
    "name": "Latin America & Caribbean",
    "normalizedName": "latin america and caribbean",
    "iso3": "LCN",
    "population": {
      "year": 2024,
      "value": 662186388
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7110323254687.35
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.3256460779393
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 73379302038.4736
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2740000
    }
  },
  "latin america and caribbean excluding high income": {
    "name": "Latin America & Caribbean (excluding high income)",
    "normalizedName": "latin america and caribbean excluding high income",
    "iso3": "LAC",
    "population": {
      "year": 2024,
      "value": 594158638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6168787362595.33
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.9165369527241
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 66100709502.6675
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2212000
    }
  },
  "latin america and the caribbean ida and ibrd countries": {
    "name": "Latin America & the Caribbean (IDA & IBRD countries)",
    "normalizedName": "latin america and the caribbean ida and ibrd countries",
    "iso3": "TLA",
    "population": {
      "year": 2024,
      "value": 647003746
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6776899040059.78
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.3604728768101
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 73379302038.4736
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2662000
    }
  },
  "latvia": {
    "name": "Latvia",
    "normalizedName": "latvia",
    "iso3": "LVA",
    "population": {
      "year": 2024,
      "value": 1866124
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43684254432.3609
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.4909914229206
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1425694079.36724
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "latvijas republika": {
    "name": "Latvia",
    "normalizedName": "latvia",
    "iso3": "LVA",
    "population": {
      "year": 2024,
      "value": 1866124
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43684254432.3609
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.4909914229206
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1425694079.36724
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "lb": {
    "name": "Lebanon",
    "normalizedName": "lebanon",
    "iso3": "LBN",
    "population": {
      "year": 2024,
      "value": 5805962
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 20078620356.9931
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 2.0863020184691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 635471571.906355
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 80000
    }
  },
  "lc": {
    "name": "St. Lucia",
    "normalizedName": "st lucia",
    "iso3": "LCA",
    "population": {
      "year": 2024,
      "value": 179744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2549062962.96296
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.75347513320073
    }
  },
  "least developed countries un classification": {
    "name": "Least developed countries: UN classification",
    "normalizedName": "least developed countries un classification",
    "iso3": "LDC",
    "population": {
      "year": 2024,
      "value": 1187777591
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1536272727812.71
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.5745960090567
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23482032412.3724
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2562000
    }
  },
  "lebanese republic": {
    "name": "Lebanon",
    "normalizedName": "lebanon",
    "iso3": "LBN",
    "population": {
      "year": 2024,
      "value": 5805962
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 20078620356.9931
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 2.0863020184691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 635471571.906355
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 80000
    }
  },
  "lebanon": {
    "name": "Lebanon",
    "normalizedName": "lebanon",
    "iso3": "LBN",
    "population": {
      "year": 2024,
      "value": 5805962
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 20078620356.9931
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 2.0863020184691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 635471571.906355
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 80000
    }
  },
  "lefatshe la botswana": {
    "name": "Botswana",
    "normalizedName": "botswana",
    "iso3": "BWA",
    "population": {
      "year": 2024,
      "value": 2521139
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19402063512.9066
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.3592759128261
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 567822651.448639
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "lesotho": {
    "name": "Lesotho",
    "normalizedName": "lesotho",
    "iso3": "LSO",
    "population": {
      "year": 2024,
      "value": 2337423
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2271759454.51107
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.9373582742703
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36295976.9958149
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "li": {
    "name": "Liechtenstein",
    "normalizedName": "liechtenstein",
    "iso3": "LIE",
    "population": {
      "year": 2024,
      "value": 40450
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 8239379403.22096
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 39.1138727542888
    }
  },
  "liberia": {
    "name": "Liberia",
    "normalizedName": "liberia",
    "iso3": "LBR",
    "population": {
      "year": 2024,
      "value": 5612817
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4779300900
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.652179108455
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 33825000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "libya": {
    "name": "Libya",
    "normalizedName": "libya",
    "iso3": "LBY",
    "population": {
      "year": 2024,
      "value": 7381023
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 48487151215.345
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 73.4971404182672
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 1573682777.31469
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "liechtenstein": {
    "name": "Liechtenstein",
    "normalizedName": "liechtenstein",
    "iso3": "LIE",
    "population": {
      "year": 2024,
      "value": 40450
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 8239379403.22096
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 39.1138727542888
    }
  },
  "lietuvos respublika": {
    "name": "Lithuania",
    "normalizedName": "lithuania",
    "iso3": "LTU",
    "population": {
      "year": 2024,
      "value": 2888278
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 84869215513.3648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.394637462385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2627474141.71702
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "lithuania": {
    "name": "Lithuania",
    "normalizedName": "lithuania",
    "iso3": "LTU",
    "population": {
      "year": 2024,
      "value": 2888278
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 84869215513.3648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.394637462385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2627474141.71702
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "lk": {
    "name": "Sri Lanka",
    "normalizedName": "sri lanka",
    "iso3": "LKA",
    "population": {
      "year": 2024,
      "value": 21916000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 98963185509.6499
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5288051289463
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1333312353.41663
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 317000
    }
  },
  "loktantrik ganatantra nepal": {
    "name": "Nepal",
    "normalizedName": "nepal",
    "iso3": "NPL",
    "population": {
      "year": 2024,
      "value": 29651054
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 42914268286.7109
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.4245020172191
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 426517834.461529
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 112000
    }
  },
  "low and middle income": {
    "name": "Low & middle income",
    "normalizedName": "low and middle income",
    "iso3": "LMY",
    "population": {
      "year": 2024,
      "value": 6563501708
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 39397098753614.4
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.211878676148
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 686768948037.908
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19924000
    }
  },
  "lr": {
    "name": "Liberia",
    "normalizedName": "liberia",
    "iso3": "LBR",
    "population": {
      "year": 2024,
      "value": 5612817
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4779300900
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.652179108455
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 33825000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "ls": {
    "name": "Lesotho",
    "normalizedName": "lesotho",
    "iso3": "LSO",
    "population": {
      "year": 2024,
      "value": 2337423
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2271759454.51107
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.9373582742703
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36295976.9958149
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "lt": {
    "name": "Lithuania",
    "normalizedName": "lithuania",
    "iso3": "LTU",
    "population": {
      "year": 2024,
      "value": 2888278
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 84869215513.3648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.394637462385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2627474141.71702
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "lu": {
    "name": "Luxembourg",
    "normalizedName": "luxembourg",
    "iso3": "LUX",
    "population": {
      "year": 2024,
      "value": 677012
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 93279851863.4062
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.65986766346083
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 871643141.196422
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "luxembourg": {
    "name": "Luxembourg",
    "normalizedName": "luxembourg",
    "iso3": "LUX",
    "population": {
      "year": 2024,
      "value": 677012
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 93279851863.4062
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.65986766346083
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 871643141.196422
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "lv": {
    "name": "Latvia",
    "normalizedName": "latvia",
    "iso3": "LVA",
    "population": {
      "year": 2024,
      "value": 1866124
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43684254432.3609
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.4909914229206
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1425694079.36724
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "ly": {
    "name": "Libya",
    "normalizedName": "libya",
    "iso3": "LBY",
    "population": {
      "year": 2024,
      "value": 7381023
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 48487151215.345
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 73.4971404182672
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 1573682777.31469
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "ly veldi island": {
    "name": "Iceland",
    "normalizedName": "iceland",
    "iso3": "ISL",
    "population": {
      "year": 2024,
      "value": 386506
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 33255181468.9382
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0940830059377
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "ma": {
    "name": "Morocco",
    "normalizedName": "morocco",
    "iso3": "MAR",
    "population": {
      "year": 2024,
      "value": 38081173
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160610994054.734
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6379794827026
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5517924399.23385
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 246000
    }
  },
  "macao": {
    "name": "Macao SAR, China",
    "normalizedName": "macao sar china",
    "iso3": "MAC",
    "population": {
      "year": 2024,
      "value": 687000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49467258923.3244
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 5.43429807775942
    }
  },
  "macao sar china": {
    "name": "Macao SAR, China",
    "normalizedName": "macao sar china",
    "iso3": "MAC",
    "population": {
      "year": 2024,
      "value": 687000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49467258923.3244
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 5.43429807775942
    }
  },
  "macao special administrative region of the peoples republic of china": {
    "name": "Macao SAR, China",
    "normalizedName": "macao sar china",
    "iso3": "MAC",
    "population": {
      "year": 2024,
      "value": 687000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49467258923.3244
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 5.43429807775942
    }
  },
  "macau": {
    "name": "Macao SAR, China",
    "normalizedName": "macao sar china",
    "iso3": "MAC",
    "population": {
      "year": 2024,
      "value": 687000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49467258923.3244
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 5.43429807775942
    }
  },
  "macedonia the former yugoslav republic of": {
    "name": "North Macedonia",
    "normalizedName": "north macedonia",
    "iso3": "MKD",
    "population": {
      "year": 2024,
      "value": 1824359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16951682245.4202
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0675864525462
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 353684979.985732
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "madagascar": {
    "name": "Madagascar",
    "normalizedName": "madagascar",
    "iso3": "MDG",
    "population": {
      "year": 2024,
      "value": 31964956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17420501490.1231
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7896189214419
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 121634246.7323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "malawi": {
    "name": "Malawi",
    "normalizedName": "malawi",
    "iso3": "MWI",
    "population": {
      "year": 2024,
      "value": 21655286
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11316411329.4619
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.0687636556069
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 117589994.544906
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "malaysia": {
    "name": "Malaysia",
    "normalizedName": "malaysia",
    "iso3": "MYS",
    "population": {
      "year": 2024,
      "value": 35557673
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 422227005428.688
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9733732564335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4312858466.81122
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 136000
    }
  },
  "maldive islands": {
    "name": "Maldives",
    "normalizedName": "maldives",
    "iso3": "MDV",
    "population": {
      "year": 2024,
      "value": 527799
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7061608267.25451
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.19750765842896
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 5000
    }
  },
  "maldives": {
    "name": "Maldives",
    "normalizedName": "maldives",
    "iso3": "MDV",
    "population": {
      "year": 2024,
      "value": 527799
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7061608267.25451
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.19750765842896
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 5000
    }
  },
  "mali": {
    "name": "Mali",
    "normalizedName": "mali",
    "iso3": "MLI",
    "population": {
      "year": 2024,
      "value": 24478595
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 26794747239.8805
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.4585096624927
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 929278520.861402
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "malo sa oloto tuto atasi o samoa": {
    "name": "Samoa",
    "normalizedName": "samoa",
    "iso3": "WSM",
    "population": {
      "year": 2024,
      "value": 218019
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1175749785.65113
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.5838860006744
    }
  },
  "malta": {
    "name": "Malta",
    "normalizedName": "malta",
    "iso3": "MLT",
    "population": {
      "year": 2024,
      "value": 568847
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24971574502.4475
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6647509488158
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 109254896.361343
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "mamlakat al bahrayn": {
    "name": "Bahrain",
    "normalizedName": "bahrain",
    "iso3": "BHR",
    "population": {
      "year": 2024,
      "value": 1588670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 47109734308.5106
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.2903517348565
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1383973404.25532
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "mann": {
    "name": "Isle of Man",
    "normalizedName": "isle of man",
    "iso3": "IMN",
    "population": {
      "year": 2024,
      "value": 84160
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 7431257410.92713
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 6.93646402700019
    }
  },
  "mannin": {
    "name": "Isle of Man",
    "normalizedName": "isle of man",
    "iso3": "IMN",
    "population": {
      "year": 2024,
      "value": 84160
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 7431257410.92713
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 6.93646402700019
    }
  },
  "marshall islands": {
    "name": "Marshall Islands",
    "normalizedName": "marshall islands",
    "iso3": "MHL",
    "population": {
      "year": 2024,
      "value": 37548
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 290108489.990234
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.1762033498926
    }
  },
  "matanitu ko viti": {
    "name": "Fiji",
    "normalizedName": "fiji",
    "iso3": "FJI",
    "population": {
      "year": 2024,
      "value": 928784
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5968125909.27126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4638965835642
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 77638335.6893706
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "mauritania": {
    "name": "Mauritania",
    "normalizedName": "mauritania",
    "iso3": "MRT",
    "population": {
      "year": 2024,
      "value": 5169395
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10908045686.8808
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.5052071100395
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 260059017.269229
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "mauritius": {
    "name": "Mauritius",
    "normalizedName": "mauritius",
    "iso3": "MUS",
    "population": {
      "year": 2024,
      "value": 1245779
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14937861786.17
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.7933931023342
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23009853.3257139
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "mc": {
    "name": "Monaco",
    "normalizedName": "monaco",
    "iso3": "MCO",
    "population": {
      "year": 2024,
      "value": 38631
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11125783372.4794
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7969646852807
    }
  },
  "md": {
    "name": "Moldova",
    "normalizedName": "moldova",
    "iso3": "MDA",
    "population": {
      "year": 2024,
      "value": 2402306
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18200340853.6517
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7804760610209
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 110725502.000124
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "me": {
    "name": "Montenegro",
    "normalizedName": "montenegro",
    "iso3": "MNE",
    "population": {
      "year": 2024,
      "value": 623525
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 8270016670.86774
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1791547564628
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 150033208.503973
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "medinat yisrael": {
    "name": "Israel",
    "normalizedName": "israel",
    "iso3": "ISR",
    "population": {
      "year": 2024,
      "value": 9974400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 540379921261.681
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3458552066585
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46505298369.3376
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 178000
    }
  },
  "mexicanos": {
    "name": "Mexico",
    "normalizedName": "mexico",
    "iso3": "MEX",
    "population": {
      "year": 2024,
      "value": 130861007
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1856365616165.94
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.7777432689428
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16726425452.0934
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 341000
    }
  },
  "mexico": {
    "name": "Mexico",
    "normalizedName": "mexico",
    "iso3": "MEX",
    "population": {
      "year": 2024,
      "value": 130861007
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1856365616165.94
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.7777432689428
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16726425452.0934
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 341000
    }
  },
  "mf": {
    "name": "St. Martin (French part)",
    "normalizedName": "st martin french part",
    "iso3": "MAF",
    "population": {
      "year": 2024,
      "value": 26129
    },
    "gdpCurrentUsd": {
      "year": 2021,
      "value": 649206262.847519
    }
  },
  "mg": {
    "name": "Madagascar",
    "normalizedName": "madagascar",
    "iso3": "MDG",
    "population": {
      "year": 2024,
      "value": 31964956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17420501490.1231
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7896189214419
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 121634246.7323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "mh": {
    "name": "Marshall Islands",
    "normalizedName": "marshall islands",
    "iso3": "MHL",
    "population": {
      "year": 2024,
      "value": 37548
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 290108489.990234
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.1762033498926
    }
  },
  "micronesia": {
    "name": "Micronesia, Fed. Sts.",
    "normalizedName": "micronesia fed sts",
    "iso3": "FSM",
    "population": {
      "year": 2024,
      "value": 113160
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 471425099.488675
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 4.99334889583356
    }
  },
  "micronesia fed sts": {
    "name": "Micronesia, Fed. Sts.",
    "normalizedName": "micronesia fed sts",
    "iso3": "FSM",
    "population": {
      "year": 2024,
      "value": 113160
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 471425099.488675
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 4.99334889583356
    }
  },
  "micronesia federated states of": {
    "name": "Micronesia, Fed. Sts.",
    "normalizedName": "micronesia fed sts",
    "iso3": "FSM",
    "population": {
      "year": 2024,
      "value": 113160
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 471425099.488675
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 4.99334889583356
    }
  },
  "middle east north africa afghanistan and pakistan": {
    "name": "Middle East, North Africa, Afghanistan & Pakistan",
    "normalizedName": "middle east north africa afghanistan and pakistan",
    "iso3": "MEA",
    "population": {
      "year": 2024,
      "value": 813146136
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5094721946852.29
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.8192384548217
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 200581632627.306
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4829000
    }
  },
  "middle east north africa afghanistan and pakistan excluding high income": {
    "name": "Middle East, North Africa, Afghanistan & Pakistan (excluding high income)",
    "normalizedName": "middle east north africa afghanistan and pakistan excluding high income",
    "iso3": "MNA",
    "population": {
      "year": 2024,
      "value": 741690916
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2203604227426.38
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.1942269601177
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 58471217236.028
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4191000
    }
  },
  "middle east north africa afghanistan and pakistan ida and ibrd": {
    "name": "Middle East, North Africa, Afghanistan & Pakistan (IDA & IBRD)",
    "normalizedName": "middle east north africa afghanistan and pakistan ida and ibrd",
    "iso3": "TMN",
    "population": {
      "year": 2024,
      "value": 736401764
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2189893127426.38
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.2740041526689
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 58471217236.028
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4191000
    }
  },
  "middle income": {
    "name": "Middle income",
    "normalizedName": "middle income",
    "iso3": "MIC",
    "population": {
      "year": 2024,
      "value": 5938893610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 38925709373017.6
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.2908796498533
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 678188056514.495
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17128000
    }
  },
  "mk": {
    "name": "North Macedonia",
    "normalizedName": "north macedonia",
    "iso3": "MKD",
    "population": {
      "year": 2024,
      "value": 1824359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16951682245.4202
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0675864525462
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 353684979.985732
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "ml": {
    "name": "Mali",
    "normalizedName": "mali",
    "iso3": "MLI",
    "population": {
      "year": 2024,
      "value": 24478595
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 26794747239.8805
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.4585096624927
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 929278520.861402
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "mm": {
    "name": "Myanmar",
    "normalizedName": "myanmar",
    "iso3": "MMR",
    "population": {
      "year": 2024,
      "value": 54500091
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74068349523.8095
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.8123706470066
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5011272415.12673
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 463000
    }
  },
  "mn": {
    "name": "Mongolia",
    "normalizedName": "mongolia",
    "iso3": "MNG",
    "population": {
      "year": 2024,
      "value": 3524788
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 23794540024.5132
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 38.1408816723984
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 180843441.375323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 18000
    }
  },
  "mo": {
    "name": "Macao SAR, China",
    "normalizedName": "macao sar china",
    "iso3": "MAC",
    "population": {
      "year": 2024,
      "value": 687000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49467258923.3244
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 5.43429807775942
    }
  },
  "moldova": {
    "name": "Moldova",
    "normalizedName": "moldova",
    "iso3": "MDA",
    "population": {
      "year": 2024,
      "value": 2402306
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18200340853.6517
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7804760610209
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 110725502.000124
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "moldova republic of": {
    "name": "Moldova",
    "normalizedName": "moldova",
    "iso3": "MDA",
    "population": {
      "year": 2024,
      "value": 2402306
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18200340853.6517
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7804760610209
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 110725502.000124
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "monaco": {
    "name": "Monaco",
    "normalizedName": "monaco",
    "iso3": "MCO",
    "population": {
      "year": 2024,
      "value": 38631
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11125783372.4794
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7969646852807
    }
  },
  "mongolia": {
    "name": "Mongolia",
    "normalizedName": "mongolia",
    "iso3": "MNG",
    "population": {
      "year": 2024,
      "value": 3524788
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 23794540024.5132
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 38.1408816723984
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 180843441.375323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 18000
    }
  },
  "montenegro": {
    "name": "Montenegro",
    "normalizedName": "montenegro",
    "iso3": "MNE",
    "population": {
      "year": 2024,
      "value": 623525
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 8270016670.86774
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1791547564628
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 150033208.503973
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "morocco": {
    "name": "Morocco",
    "normalizedName": "morocco",
    "iso3": "MAR",
    "population": {
      "year": 2024,
      "value": 38081173
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160610994054.734
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6379794827026
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5517924399.23385
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 246000
    }
  },
  "mozambique": {
    "name": "Mozambique",
    "normalizedName": "mozambique",
    "iso3": "MOZ",
    "population": {
      "year": 2024,
      "value": 34631766
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22745341305.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.9003012294797
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 450448587.393598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "mp": {
    "name": "Northern Mariana Islands",
    "normalizedName": "northern mariana islands",
    "iso3": "MNP",
    "population": {
      "year": 2024,
      "value": 44278
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 1096000000
    }
  },
  "mr": {
    "name": "Mauritania",
    "normalizedName": "mauritania",
    "iso3": "MRT",
    "population": {
      "year": 2024,
      "value": 5169395
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10908045686.8808
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.5052071100395
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 260059017.269229
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 21000
    }
  },
  "mt": {
    "name": "Malta",
    "normalizedName": "malta",
    "iso3": "MLT",
    "population": {
      "year": 2024,
      "value": 568847
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24971574502.4475
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6647509488158
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 109254896.361343
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "mu": {
    "name": "Mauritius",
    "normalizedName": "mauritius",
    "iso3": "MUS",
    "population": {
      "year": 2024,
      "value": 1245779
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14937861786.17
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.7933931023342
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23009853.3257139
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "muso oa lesotho": {
    "name": "Lesotho",
    "normalizedName": "lesotho",
    "iso3": "LSO",
    "population": {
      "year": 2024,
      "value": 2337423
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2271759454.51107
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.9373582742703
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36295976.9958149
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "mv": {
    "name": "Maldives",
    "normalizedName": "maldives",
    "iso3": "MDV",
    "population": {
      "year": 2024,
      "value": 527799
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7061608267.25451
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.19750765842896
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 5000
    }
  },
  "mw": {
    "name": "Malawi",
    "normalizedName": "malawi",
    "iso3": "MWI",
    "population": {
      "year": 2024,
      "value": 21655286
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11316411329.4619
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.0687636556069
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 117589994.544906
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "mx": {
    "name": "Mexico",
    "normalizedName": "mexico",
    "iso3": "MEX",
    "population": {
      "year": 2024,
      "value": 130861007
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1856365616165.94
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.7777432689428
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16726425452.0934
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 341000
    }
  },
  "my": {
    "name": "Malaysia",
    "normalizedName": "malaysia",
    "iso3": "MYS",
    "population": {
      "year": 2024,
      "value": 35557673
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 422227005428.688
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9733732564335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4312858466.81122
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 136000
    }
  },
  "myanmar": {
    "name": "Myanmar",
    "normalizedName": "myanmar",
    "iso3": "MMR",
    "population": {
      "year": 2024,
      "value": 54500091
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74068349523.8095
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.8123706470066
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5011272415.12673
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 463000
    }
  },
  "mz": {
    "name": "Mozambique",
    "normalizedName": "mozambique",
    "iso3": "MOZ",
    "population": {
      "year": 2024,
      "value": 34631766
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22745341305.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.9003012294797
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 450448587.393598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "na": {
    "name": "Namibia",
    "normalizedName": "namibia",
    "iso3": "NAM",
    "population": {
      "year": 2024,
      "value": 3030131
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13372354511.716
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.8634821730246
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 362392304.29255
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "naijiria": {
    "name": "Nigeria",
    "normalizedName": "nigeria",
    "iso3": "NGA",
    "population": {
      "year": 2024,
      "value": 232679478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 252261880141.151
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.1967486361818
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1133303623.27648
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 223000
    }
  },
  "namibia": {
    "name": "Namibia",
    "normalizedName": "namibia",
    "iso3": "NAM",
    "population": {
      "year": 2024,
      "value": 3030131
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13372354511.716
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.8634821730246
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 362392304.29255
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "namibie": {
    "name": "Namibia",
    "normalizedName": "namibia",
    "iso3": "NAM",
    "population": {
      "year": 2024,
      "value": 3030131
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13372354511.716
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.8634821730246
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 362392304.29255
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "naoero": {
    "name": "Nauru",
    "normalizedName": "nauru",
    "iso3": "NRU",
    "population": {
      "year": 2024,
      "value": 11947
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 162588620.632234
    }
  },
  "nation of brunei": {
    "name": "Brunei Darussalam",
    "normalizedName": "brunei darussalam",
    "iso3": "BRN",
    "population": {
      "year": 2024,
      "value": 462721
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15340808592.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 61.6755225796828
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 558608208.955224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "nation of brunei abode of peace": {
    "name": "Brunei Darussalam",
    "normalizedName": "brunei darussalam",
    "iso3": "BRN",
    "population": {
      "year": 2024,
      "value": 462721
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15340808592.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 61.6755225796828
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 558608208.955224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "nauru": {
    "name": "Nauru",
    "normalizedName": "nauru",
    "iso3": "NRU",
    "population": {
      "year": 2024,
      "value": 11947
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 162588620.632234
    }
  },
  "nc": {
    "name": "New Caledonia",
    "normalizedName": "new caledonia",
    "iso3": "NCL",
    "population": {
      "year": 2024,
      "value": 292639
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 8548919387.12607
    },
    "industryShareOfGdp": {
      "year": 2019,
      "value": 22.3267326732673
    }
  },
  "ne": {
    "name": "Niger",
    "normalizedName": "niger",
    "iso3": "NER",
    "population": {
      "year": 2024,
      "value": 27032412
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19876128485.7857
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5682015922691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 435880522.487372
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "nederland": {
    "name": "Netherlands",
    "normalizedName": "netherlands",
    "iso3": "NLD",
    "population": {
      "year": 2024,
      "value": 17993485
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1214927698572.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5234908357454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23179211260.1708
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "nepal": {
    "name": "Nepal",
    "normalizedName": "nepal",
    "iso3": "NPL",
    "population": {
      "year": 2024,
      "value": 29651054
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 42914268286.7109
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.4245020172191
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 426517834.461529
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 112000
    }
  },
  "netherlands": {
    "name": "Netherlands",
    "normalizedName": "netherlands",
    "iso3": "NLD",
    "population": {
      "year": 2024,
      "value": 17993485
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1214927698572.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5234908357454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23179211260.1708
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "new caledonia": {
    "name": "New Caledonia",
    "normalizedName": "new caledonia",
    "iso3": "NCL",
    "population": {
      "year": 2024,
      "value": 292639
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 8548919387.12607
    },
    "industryShareOfGdp": {
      "year": 2019,
      "value": 22.3267326732673
    }
  },
  "new zealand": {
    "name": "New Zealand",
    "normalizedName": "new zealand",
    "iso3": "NZL",
    "population": {
      "year": 2024,
      "value": 5287500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 260172385097.616
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 19.6044449752619
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2998527517.58211
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "ng": {
    "name": "Nigeria",
    "normalizedName": "nigeria",
    "iso3": "NGA",
    "population": {
      "year": 2024,
      "value": 232679478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 252261880141.151
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.1967486361818
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1133303623.27648
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 223000
    }
  },
  "ngwane": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "ni": {
    "name": "Nicaragua",
    "normalizedName": "nicaragua",
    "iso3": "NIC",
    "population": {
      "year": 2024,
      "value": 6916140
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19693982967.5926
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.5567949801144
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 105264016.309888
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "nicaragua": {
    "name": "Nicaragua",
    "normalizedName": "nicaragua",
    "iso3": "NIC",
    "population": {
      "year": 2024,
      "value": 6916140
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19693982967.5926
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.5567949801144
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 105264016.309888
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "niger": {
    "name": "Niger",
    "normalizedName": "niger",
    "iso3": "NER",
    "population": {
      "year": 2024,
      "value": 27032412
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19876128485.7857
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5682015922691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 435880522.487372
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "nigeria": {
    "name": "Nigeria",
    "normalizedName": "nigeria",
    "iso3": "NGA",
    "population": {
      "year": 2024,
      "value": 232679478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 252261880141.151
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.1967486361818
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1133303623.27648
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 223000
    }
  },
  "nihon": {
    "name": "Japan",
    "normalizedName": "japan",
    "iso3": "JPN",
    "population": {
      "year": 2024,
      "value": 123975371
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4027597523550.58
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 28.6021835997719
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 55273904316.7083
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 261000
    }
  },
  "nijar": {
    "name": "Niger",
    "normalizedName": "niger",
    "iso3": "NER",
    "population": {
      "year": 2024,
      "value": 27032412
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19876128485.7857
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5682015922691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 435880522.487372
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "nijeriya": {
    "name": "Nigeria",
    "normalizedName": "nigeria",
    "iso3": "NGA",
    "population": {
      "year": 2024,
      "value": 232679478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 252261880141.151
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.1967486361818
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1133303623.27648
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 223000
    }
  },
  "nippon": {
    "name": "Japan",
    "normalizedName": "japan",
    "iso3": "JPN",
    "population": {
      "year": 2024,
      "value": 123975371
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4027597523550.58
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 28.6021835997719
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 55273904316.7083
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 261000
    }
  },
  "nl": {
    "name": "Netherlands",
    "normalizedName": "netherlands",
    "iso3": "NLD",
    "population": {
      "year": 2024,
      "value": 17993485
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1214927698572.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5234908357454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23179211260.1708
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "no": {
    "name": "Norway",
    "normalizedName": "norway",
    "iso3": "NOR",
    "population": {
      "year": 2024,
      "value": 5572279
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 483592648313.301
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9541773996335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10435320375.7091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "noreg": {
    "name": "Norway",
    "normalizedName": "norway",
    "iso3": "NOR",
    "population": {
      "year": 2024,
      "value": 5572279
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 483592648313.301
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9541773996335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10435320375.7091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "norge": {
    "name": "Norway",
    "normalizedName": "norway",
    "iso3": "NOR",
    "population": {
      "year": 2024,
      "value": 5572279
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 483592648313.301
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9541773996335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10435320375.7091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "north america": {
    "name": "North America",
    "normalizedName": "north america",
    "iso3": "NAC",
    "population": {
      "year": 2024,
      "value": 381464223
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 31003826557365
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 18.475272284549
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1026655897810.22
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1467000
    }
  },
  "north korea": {
    "name": "Korea, Dem. People's Rep.",
    "normalizedName": "korea dem peoples rep",
    "iso3": "PRK",
    "population": {
      "year": 2024,
      "value": 26498823
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1604444444.44444
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1469000
    }
  },
  "north macedonia": {
    "name": "North Macedonia",
    "normalizedName": "north macedonia",
    "iso3": "MKD",
    "population": {
      "year": 2024,
      "value": 1824359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16951682245.4202
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0675864525462
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 353684979.985732
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "northern mariana islands": {
    "name": "Northern Mariana Islands",
    "normalizedName": "northern mariana islands",
    "iso3": "MNP",
    "population": {
      "year": 2024,
      "value": 44278
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 1096000000
    }
  },
  "norway": {
    "name": "Norway",
    "normalizedName": "norway",
    "iso3": "NOR",
    "population": {
      "year": 2024,
      "value": 5572279
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 483592648313.301
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.9541773996335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10435320375.7091
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "np": {
    "name": "Nepal",
    "normalizedName": "nepal",
    "iso3": "NPL",
    "population": {
      "year": 2024,
      "value": 29651054
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 42914268286.7109
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.4245020172191
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 426517834.461529
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 112000
    }
  },
  "nr": {
    "name": "Nauru",
    "normalizedName": "nauru",
    "iso3": "NRU",
    "population": {
      "year": 2024,
      "value": 11947
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 162588620.632234
    }
  },
  "nz": {
    "name": "New Zealand",
    "normalizedName": "new zealand",
    "iso3": "NZL",
    "population": {
      "year": 2024,
      "value": 5287500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 260172385097.616
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 19.6044449752619
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2998527517.58211
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "o zbekiston respublikasi": {
    "name": "Uzbekistan",
    "normalizedName": "uzbekistan",
    "iso3": "UZB",
    "population": {
      "year": 2024,
      "value": 36361859
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 114965293466.611
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.8097631182563
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1440385072.20752
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 68000
    }
  },
  "oecd members": {
    "name": "OECD members",
    "normalizedName": "oecd members",
    "iso3": "OED",
    "population": {
      "year": 2024,
      "value": 1396877448
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 67500141717526.4
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 21.8932359142346
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1728774428175.99
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5861000
    }
  },
  "oesterreich": {
    "name": "Austria",
    "normalizedName": "austria",
    "iso3": "AUT",
    "population": {
      "year": 2024,
      "value": 9177982
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 534790720466.822
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.5834201904085
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5258693991.82582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "om": {
    "name": "Oman",
    "normalizedName": "oman",
    "iso3": "OMN",
    "population": {
      "year": 2024,
      "value": 5281538
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 107137198769.386
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 54.1653226231175
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5988296488.94668
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "oman": {
    "name": "Oman",
    "normalizedName": "oman",
    "iso3": "OMN",
    "population": {
      "year": 2024,
      "value": 5281538
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 107137198769.386
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 54.1653226231175
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5988296488.94668
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "oriental republic of uruguay": {
    "name": "Uruguay",
    "normalizedName": "uruguay",
    "iso3": "URY",
    "population": {
      "year": 2024,
      "value": 3386588
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 80961511073.5797
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7572573016825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1736764487.451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "osterreich": {
    "name": "Austria",
    "normalizedName": "austria",
    "iso3": "AUT",
    "population": {
      "year": 2024,
      "value": 9177982
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 534790720466.822
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.5834201904085
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5258693991.82582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "other small states": {
    "name": "Other small states",
    "normalizedName": "other small states",
    "iso3": "OSS",
    "population": {
      "year": 2024,
      "value": 12931878
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 208127281931.64
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.7441812404393
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 3050755014.75301
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 61000
    }
  },
  "pa": {
    "name": "Panama",
    "normalizedName": "panama",
    "iso3": "PAN",
    "population": {
      "year": 2024,
      "value": 4515577
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 86523959131.7472
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035525177363
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "pacific island small states": {
    "name": "Pacific island small states",
    "normalizedName": "pacific island small states",
    "iso3": "PSS",
    "population": {
      "year": 2024,
      "value": 2722467
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12124739862.5303
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.136580872645
    }
  },
  "pais korsou": {
    "name": "Curacao",
    "normalizedName": "curacao",
    "iso3": "CUW",
    "population": {
      "year": 2024,
      "value": 155967
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3561178196.20713
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.1862862941161
    }
  },
  "pakistan": {
    "name": "Pakistan",
    "normalizedName": "pakistan",
    "iso3": "PAK",
    "population": {
      "year": 2024,
      "value": 251269164
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 371570000121.266
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.2457551236068
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10165952756.2448
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 943000
    }
  },
  "palau": {
    "name": "Palau",
    "normalizedName": "palau",
    "iso3": "PLW",
    "population": {
      "year": 2024,
      "value": 17695
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 276733062.744141
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 10.0673824813859
    }
  },
  "palestine": {
    "name": "West Bank and Gaza",
    "normalizedName": "west bank and gaza",
    "iso3": "PSE",
    "population": {
      "year": 2024,
      "value": 5289152
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13711100000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 15.5805444898279
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "palestine state of": {
    "name": "West Bank and Gaza",
    "normalizedName": "west bank and gaza",
    "iso3": "PSE",
    "population": {
      "year": 2024,
      "value": 5289152
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13711100000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 15.5805444898279
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "panama": {
    "name": "Panama",
    "normalizedName": "panama",
    "iso3": "PAN",
    "population": {
      "year": 2024,
      "value": 4515577
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 86523959131.7472
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035525177363
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "papua new guinea": {
    "name": "Papua New Guinea",
    "normalizedName": "papua new guinea",
    "iso3": "PNG",
    "population": {
      "year": 2024,
      "value": 10576502
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 31800428265.5246
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 36.2878065224517
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91005056.1232259
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "paraguay": {
    "name": "Paraguay",
    "normalizedName": "paraguay",
    "iso3": "PRY",
    "population": {
      "year": 2024,
      "value": 6929153
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 44458118397.4445
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.4816951610773
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 413971348.08491
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 29000
    }
  },
  "pe": {
    "name": "Peru",
    "normalizedName": "peru",
    "iso3": "PER",
    "population": {
      "year": 2024,
      "value": 34217848
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 289221969062.941
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9723838777869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2565268613.71996
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "peoples democratic republic of algeria": {
    "name": "Algeria",
    "normalizedName": "algeria",
    "iso3": "DZA",
    "population": {
      "year": 2024,
      "value": 46814308
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 269322281664.773
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.1956789537864
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21811242555.0313
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 326000
    }
  },
  "peoples republic of bangladesh": {
    "name": "Bangladesh",
    "normalizedName": "bangladesh",
    "iso3": "BGD",
    "population": {
      "year": 2024,
      "value": 173562364
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 450119432068.852
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.0971743458877
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4034561892.72044
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 227000
    }
  },
  "peoples republic of china": {
    "name": "China",
    "normalizedName": "china",
    "iso3": "CHN",
    "population": {
      "year": 2024,
      "value": 1408975000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18743803170827.2
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4756594453045
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 313658330217.176
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2535000
    }
  },
  "peru": {
    "name": "Peru",
    "normalizedName": "peru",
    "iso3": "PER",
    "population": {
      "year": 2024,
      "value": 34217848
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 289221969062.941
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9723838777869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2565268613.71996
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "pf": {
    "name": "French Polynesia",
    "normalizedName": "french polynesia",
    "iso3": "PYF",
    "population": {
      "year": 2024,
      "value": 281807
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6323716355.05009
    },
    "industryShareOfGdp": {
      "year": 2020,
      "value": 10.646123379638
    }
  },
  "pg": {
    "name": "Papua New Guinea",
    "normalizedName": "papua new guinea",
    "iso3": "PNG",
    "population": {
      "year": 2024,
      "value": 10576502
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 31800428265.5246
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 36.2878065224517
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91005056.1232259
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "ph": {
    "name": "Philippines",
    "normalizedName": "philippines",
    "iso3": "PHL",
    "population": {
      "year": 2024,
      "value": 115843670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 461617509782.355
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.6939779931321
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6117535232.86185
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 157000
    }
  },
  "philippines": {
    "name": "Philippines",
    "normalizedName": "philippines",
    "iso3": "PHL",
    "population": {
      "year": 2024,
      "value": 115843670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 461617509782.355
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.6939779931321
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6117535232.86185
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 157000
    }
  },
  "pk": {
    "name": "Pakistan",
    "normalizedName": "pakistan",
    "iso3": "PAK",
    "population": {
      "year": 2024,
      "value": 251269164
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 371570000121.266
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.2457551236068
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 10165952756.2448
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 943000
    }
  },
  "pl": {
    "name": "Poland",
    "normalizedName": "poland",
    "iso3": "POL",
    "population": {
      "year": 2024,
      "value": 36559233
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 917767106146.761
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.2480779716168
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 38000728652.37
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 189000
    }
  },
  "pleasant island": {
    "name": "Nauru",
    "normalizedName": "nauru",
    "iso3": "NRU",
    "population": {
      "year": 2024,
      "value": 11947
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 162588620.632234
    }
  },
  "plurinational state of bolivia": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "poblacht na heireann": {
    "name": "Ireland",
    "normalizedName": "ireland",
    "iso3": "IRL",
    "population": {
      "year": 2024,
      "value": 5395790
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 609157459747.205
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.6325795420542
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1330503579.37914
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "poland": {
    "name": "Poland",
    "normalizedName": "poland",
    "iso3": "POL",
    "population": {
      "year": 2024,
      "value": 36559233
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 917767106146.761
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.2480779716168
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 38000728652.37
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 189000
    }
  },
  "polynesie francaise": {
    "name": "French Polynesia",
    "normalizedName": "french polynesia",
    "iso3": "PYF",
    "population": {
      "year": 2024,
      "value": 281807
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6323716355.05009
    },
    "industryShareOfGdp": {
      "year": 2020,
      "value": 10.646123379638
    }
  },
  "porinetia farani": {
    "name": "French Polynesia",
    "normalizedName": "french polynesia",
    "iso3": "PYF",
    "population": {
      "year": 2024,
      "value": 281807
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6323716355.05009
    },
    "industryShareOfGdp": {
      "year": 2020,
      "value": 10.646123379638
    }
  },
  "portugal": {
    "name": "Portugal",
    "normalizedName": "portugal",
    "iso3": "PRT",
    "population": {
      "year": 2024,
      "value": 10694681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 313271185085.102
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.6896910617551
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4641618584.64707
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 52000
    }
  },
  "portuguesa": {
    "name": "Portugal",
    "normalizedName": "portugal",
    "iso3": "PRT",
    "population": {
      "year": 2024,
      "value": 10694681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 313271185085.102
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.6896910617551
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4641618584.64707
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 52000
    }
  },
  "portuguese republic": {
    "name": "Portugal",
    "normalizedName": "portugal",
    "iso3": "PRT",
    "population": {
      "year": 2024,
      "value": 10694681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 313271185085.102
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.6896910617551
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4641618584.64707
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 52000
    }
  },
  "post demographic dividend": {
    "name": "Post-demographic dividend",
    "normalizedName": "post demographic dividend",
    "iso3": "PST",
    "population": {
      "year": 2024,
      "value": 1128377826
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 62787810951925.4
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 21.1561591061485
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1660855724435.86
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4708000
    }
  },
  "pr": {
    "name": "Puerto Rico (US)",
    "normalizedName": "puerto rico us",
    "iso3": "PRI",
    "population": {
      "year": 2024,
      "value": 3203295
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 126029527033.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 47.1610117080772
    }
  },
  "prathet": {
    "name": "Thailand",
    "normalizedName": "thailand",
    "iso3": "THA",
    "population": {
      "year": 2024,
      "value": 71668011
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 526517658841.684
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.1359776535892
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5522411647.48004
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 455000
    }
  },
  "pre demographic dividend": {
    "name": "Pre-demographic dividend",
    "normalizedName": "pre demographic dividend",
    "iso3": "PRE",
    "population": {
      "year": 2024,
      "value": 1105951788
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1510802883684.15
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.2611122535581
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 22167041478.3118
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1991000
    }
  },
  "principality of andorra": {
    "name": "Andorra",
    "normalizedName": "andorra",
    "iso3": "AND",
    "population": {
      "year": 2024,
      "value": 81938
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4039842405.48117
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7530228782248
    }
  },
  "principality of liechtenstein": {
    "name": "Liechtenstein",
    "normalizedName": "liechtenstein",
    "iso3": "LIE",
    "population": {
      "year": 2024,
      "value": 40450
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 8239379403.22096
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 39.1138727542888
    }
  },
  "principality of monaco": {
    "name": "Monaco",
    "normalizedName": "monaco",
    "iso3": "MCO",
    "population": {
      "year": 2024,
      "value": 38631
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11125783372.4794
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7969646852807
    }
  },
  "principat dandorra": {
    "name": "Andorra",
    "normalizedName": "andorra",
    "iso3": "AND",
    "population": {
      "year": 2024,
      "value": 81938
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4039842405.48117
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7530228782248
    }
  },
  "principaute de monaco": {
    "name": "Monaco",
    "normalizedName": "monaco",
    "iso3": "MCO",
    "population": {
      "year": 2024,
      "value": 38631
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11125783372.4794
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.7969646852807
    }
  },
  "ps": {
    "name": "West Bank and Gaza",
    "normalizedName": "west bank and gaza",
    "iso3": "PSE",
    "population": {
      "year": 2024,
      "value": 5289152
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13711100000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 15.5805444898279
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "pt": {
    "name": "Portugal",
    "normalizedName": "portugal",
    "iso3": "PRT",
    "population": {
      "year": 2024,
      "value": 10694681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 313271185085.102
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.6896910617551
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4641618584.64707
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 52000
    }
  },
  "publika de an la": {
    "name": "Angola",
    "normalizedName": "angola",
    "iso3": "AGO",
    "population": {
      "year": 2024,
      "value": 37885849
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 100998916781.079
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.56731745622
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 922050813.886942
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 117000
    }
  },
  "puerto rico": {
    "name": "Puerto Rico (US)",
    "normalizedName": "puerto rico us",
    "iso3": "PRI",
    "population": {
      "year": 2024,
      "value": 3203295
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 126029527033.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 47.1610117080772
    }
  },
  "puerto rico us": {
    "name": "Puerto Rico (US)",
    "normalizedName": "puerto rico us",
    "iso3": "PRI",
    "population": {
      "year": 2024,
      "value": 3203295
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 126029527033.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 47.1610117080772
    }
  },
  "pw": {
    "name": "Palau",
    "normalizedName": "palau",
    "iso3": "PLW",
    "population": {
      "year": 2024,
      "value": 17695
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 276733062.744141
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 10.0673824813859
    }
  },
  "py": {
    "name": "Paraguay",
    "normalizedName": "paraguay",
    "iso3": "PRY",
    "population": {
      "year": 2024,
      "value": 6929153
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 44458118397.4445
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.4816951610773
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 413971348.08491
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 29000
    }
  },
  "pyidaunzu thanmada myama nainngandaw": {
    "name": "Myanmar",
    "normalizedName": "myanmar",
    "iso3": "MMR",
    "population": {
      "year": 2024,
      "value": 54500091
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74068349523.8095
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.8123706470066
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5011272415.12673
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 463000
    }
  },
  "qa": {
    "name": "Qatar",
    "normalizedName": "qatar",
    "iso3": "QAT",
    "population": {
      "year": 2024,
      "value": 2857822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 219162637362.637
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 58.236268915653
    },
    "militaryExpenditureUsd": {
      "year": 2022,
      "value": 15412087912.0879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "qatar": {
    "name": "Qatar",
    "normalizedName": "qatar",
    "iso3": "QAT",
    "population": {
      "year": 2024,
      "value": 2857822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 219162637362.637
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 58.236268915653
    },
    "militaryExpenditureUsd": {
      "year": 2022,
      "value": 15412087912.0879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "qazaqstan": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "qazaqstan respublikas": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "ratcha anachak thai": {
    "name": "Thailand",
    "normalizedName": "thailand",
    "iso3": "THA",
    "population": {
      "year": 2024,
      "value": 71668011
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 526517658841.684
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.1359776535892
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5522411647.48004
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 455000
    }
  },
  "regiao administrativa especial de macau da republica popular da china": {
    "name": "Macao SAR, China",
    "normalizedName": "macao sar china",
    "iso3": "MAC",
    "population": {
      "year": 2024,
      "value": 687000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49467258923.3244
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 5.43429807775942
    }
  },
  "reino de espana": {
    "name": "Spain",
    "normalizedName": "spain",
    "iso3": "ESP",
    "population": {
      "year": 2024,
      "value": 48848840
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1725671652742.19
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.4537517327028
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24615397928.7413
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 199000
    }
  },
  "repiblik ayiti": {
    "name": "Haiti",
    "normalizedName": "haiti",
    "iso3": "HTI",
    "population": {
      "year": 2024,
      "value": 11772557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25224154990.7946
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.3589256118432
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 19751091.2623219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "repiblik sesel": {
    "name": "Seychelles",
    "normalizedName": "seychelles",
    "iso3": "SYC",
    "population": {
      "year": 2024,
      "value": 121354
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2167239562.46013
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.2929752814172
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 26860869.6918082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "repoblikani madagasikara": {
    "name": "Madagascar",
    "normalizedName": "madagascar",
    "iso3": "MDG",
    "population": {
      "year": 2024,
      "value": 31964956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17420501490.1231
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7896189214419
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 121634246.7323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "repubblica di san marino": {
    "name": "San Marino",
    "normalizedName": "san marino",
    "iso3": "SMR",
    "population": {
      "year": 2024,
      "value": 33977
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 2027527227.831
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 35.7653533988989
    }
  },
  "repubblica italiana": {
    "name": "Italy",
    "normalizedName": "italy",
    "iso3": "ITA",
    "population": {
      "year": 2024,
      "value": 58952704
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2380825077243.59
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.3316588315233
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 37964578316.9022
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 338000
    }
  },
  "repubblika ta malta": {
    "name": "Malta",
    "normalizedName": "malta",
    "iso3": "MLT",
    "population": {
      "year": 2024,
      "value": 568847
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24971574502.4475
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6647509488158
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 109254896.361343
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "republic of albania": {
    "name": "Albania",
    "normalizedName": "albania",
    "iso3": "ALB",
    "population": {
      "year": 2024,
      "value": 2377128
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 27046429296.6673
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4011031082403
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 535472559.206879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "republic of angola": {
    "name": "Angola",
    "normalizedName": "angola",
    "iso3": "AGO",
    "population": {
      "year": 2024,
      "value": 37885849
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 100998916781.079
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.56731745622
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 922050813.886942
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 117000
    }
  },
  "republic of armenia": {
    "name": "Armenia",
    "normalizedName": "armenia",
    "iso3": "ARM",
    "population": {
      "year": 2024,
      "value": 3033500
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25955275380.0321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.8570663651858
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1418011710.7943
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "republic of austria": {
    "name": "Austria",
    "normalizedName": "austria",
    "iso3": "AUT",
    "population": {
      "year": 2024,
      "value": 9177982
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 534790720466.822
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.5834201904085
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5258693991.82582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "republic of azerbaijan": {
    "name": "Azerbaijan",
    "normalizedName": "azerbaijan",
    "iso3": "AZE",
    "population": {
      "year": 2024,
      "value": 10202830
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74315882352.9412
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 42.6119822379825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 3777088235.29412
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 82000
    }
  },
  "republic of belarus": {
    "name": "Belarus",
    "normalizedName": "belarus",
    "iso3": "BLR",
    "population": {
      "year": 2024,
      "value": 9132629
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 75961865471.9129
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7081725380272
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1491391768.48364
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "republic of benin": {
    "name": "Benin",
    "normalizedName": "benin",
    "iso3": "BEN",
    "population": {
      "year": 2024,
      "value": 14462724
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 21482643706.4249
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3838276050023
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 154107719.732787
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "republic of botswana": {
    "name": "Botswana",
    "normalizedName": "botswana",
    "iso3": "BWA",
    "population": {
      "year": 2024,
      "value": 2521139
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19402063512.9066
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.3592759128261
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 567822651.448639
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "republic of bulgaria": {
    "name": "Bulgaria",
    "normalizedName": "bulgaria",
    "iso3": "BGR",
    "population": {
      "year": 2024,
      "value": 6441421
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113343355779.985
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.1316956323365
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2329834254.14365
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "republic of burundi": {
    "name": "Burundi",
    "normalizedName": "burundi",
    "iso3": "BDI",
    "population": {
      "year": 2024,
      "value": 14047786
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3082433067.32634
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.6555373481347
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 171829784.578258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 31000
    }
  },
  "republic of cabo verde": {
    "name": "Cabo Verde",
    "normalizedName": "cabo verde",
    "iso3": "CPV",
    "population": {
      "year": 2024,
      "value": 524877
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2725414150.72735
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6673986664263
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16827224.9254434
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "republic of cameroon": {
    "name": "Cameroon",
    "normalizedName": "cameroon",
    "iso3": "CMR",
    "population": {
      "year": 2024,
      "value": 29123744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53296694320.2057
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.2350957105105
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 534852005.33635
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 34000
    }
  },
  "republic of chad": {
    "name": "Chad",
    "normalizedName": "chad",
    "iso3": "TCD",
    "population": {
      "year": 2024,
      "value": 20299123
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19518819751.283
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.6836279280408
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 557711240.140698
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 45000
    }
  },
  "republic of chile": {
    "name": "Chile",
    "normalizedName": "chile",
    "iso3": "CHL",
    "population": {
      "year": 2024,
      "value": 19764771
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 330267137371.592
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.0858422756464
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5105441707.26122
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 114000
    }
  },
  "republic of colombia": {
    "name": "Colombia",
    "normalizedName": "colombia",
    "iso3": "COL",
    "population": {
      "year": 2024,
      "value": 52886363
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 418818154879.271
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0607806747001
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15096259111.9062
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 428000
    }
  },
  "republic of costa rica": {
    "name": "Costa Rica",
    "normalizedName": "costa rica",
    "iso3": "CRI",
    "population": {
      "year": 2024,
      "value": 5129910
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 95350423176.5962
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.7069225452506
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "republic of cote divoire": {
    "name": "Cote d'Ivoire",
    "normalizedName": "cote divoire",
    "iso3": "CIV",
    "population": {
      "year": 2024,
      "value": 31934230
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 87113179149.284
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0438599104554
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 658353218.218127
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "republic of croatia": {
    "name": "Croatia",
    "normalizedName": "croatia",
    "iso3": "HRV",
    "population": {
      "year": 2024,
      "value": 3866200
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 92983810328.9088
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.1915825783267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1629055602.0691
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "republic of cuba": {
    "name": "Cuba",
    "normalizedName": "cuba",
    "iso3": "CUB",
    "population": {
      "year": 2024,
      "value": 10979783
    },
    "gdpCurrentUsd": {
      "year": 2020,
      "value": 107352000000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.8481550383595
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 128609126.95598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 76000
    }
  },
  "republic of cyprus": {
    "name": "Cyprus",
    "normalizedName": "cyprus",
    "iso3": "CYP",
    "population": {
      "year": 2024,
      "value": 1358282
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37634533331.8902
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.1357928688814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 598185755.607045
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "republic of djibouti": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "republic of ecuador": {
    "name": "Ecuador",
    "normalizedName": "ecuador",
    "iso3": "ECU",
    "population": {
      "year": 2024,
      "value": 18135478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 124676074700
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5126558399741
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2698000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "republic of el salvador": {
    "name": "El Salvador",
    "normalizedName": "el salvador",
    "iso3": "SLV",
    "population": {
      "year": 2024,
      "value": 6338193
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 35364960000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4383118205139
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 425200000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "republic of equatorial guinea": {
    "name": "Equatorial Guinea",
    "normalizedName": "equatorial guinea",
    "iso3": "GNQ",
    "population": {
      "year": 2024,
      "value": 1892516
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12765777677.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 45.7526505675476
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 113135237.554975
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "republic of estonia": {
    "name": "Estonia",
    "normalizedName": "estonia",
    "iso3": "EST",
    "population": {
      "year": 2024,
      "value": 1372341
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43130419829.35
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.148164473251
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1441919732.77431
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "republic of fiji": {
    "name": "Fiji",
    "normalizedName": "fiji",
    "iso3": "FJI",
    "population": {
      "year": 2024,
      "value": 928784
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5968125909.27126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4638965835642
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 77638335.6893706
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "republic of finland": {
    "name": "Finland",
    "normalizedName": "finland",
    "iso3": "FIN",
    "population": {
      "year": 2024,
      "value": 5619911
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 298696961297.656
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7842138257665
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6987848067.30834
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "republic of ghana": {
    "name": "Ghana",
    "normalizedName": "ghana",
    "iso3": "GHA",
    "population": {
      "year": 2024,
      "value": 34427414
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 82308110386.4641
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.519769781916
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 268736705.433852
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "republic of guatemala": {
    "name": "Guatemala",
    "normalizedName": "guatemala",
    "iso3": "GTM",
    "population": {
      "year": 2024,
      "value": 18406359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 113199581158.203
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.7347298279081
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 415185334.034068
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 43000
    }
  },
  "republic of guinea": {
    "name": "Guinea",
    "normalizedName": "guinea",
    "iso3": "GIN",
    "population": {
      "year": 2024,
      "value": 14754785
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25008678293.4084
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1163848517075
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 562455950.499682
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "republic of guinea bissau": {
    "name": "Guinea-Bissau",
    "normalizedName": "guinea bissau",
    "iso3": "GNB",
    "population": {
      "year": 2024,
      "value": 2201352
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2218393804.54798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.6143788633346
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 25292392.1705683
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "republic of haiti": {
    "name": "Haiti",
    "normalizedName": "haiti",
    "iso3": "HTI",
    "population": {
      "year": 2024,
      "value": 11772557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25224154990.7946
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.3589256118432
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 19751091.2623219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "republic of honduras": {
    "name": "Honduras",
    "normalizedName": "honduras",
    "iso3": "HND",
    "population": {
      "year": 2024,
      "value": 10825703
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37093565854.0437
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.1259397552196
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 581271651.183095
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "republic of iceland": {
    "name": "Iceland",
    "normalizedName": "iceland",
    "iso3": "ISL",
    "population": {
      "year": 2024,
      "value": 386506
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 33255181468.9382
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0940830059377
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "republic of india": {
    "name": "India",
    "normalizedName": "india",
    "iso3": "IND",
    "population": {
      "year": 2024,
      "value": 1450935791
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3909891533858.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.6285041297852
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 86125976248.5524
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3068000
    }
  },
  "republic of indonesia": {
    "name": "Indonesia",
    "normalizedName": "indonesia",
    "iso3": "IDN",
    "population": {
      "year": 2024,
      "value": 283487931
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1396300098190.97
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.3184857249869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 11042843809.9082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 676000
    }
  },
  "republic of iraq": {
    "name": "Iraq",
    "normalizedName": "iraq",
    "iso3": "IRQ",
    "population": {
      "year": 2024,
      "value": 46042015
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 279641257615.385
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 51.5717701751509
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6178546529.67549
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 459000
    }
  },
  "republic of ireland": {
    "name": "Ireland",
    "normalizedName": "ireland",
    "iso3": "IRL",
    "population": {
      "year": 2024,
      "value": 5395790
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 609157459747.205
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.6325795420542
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1330503579.37914
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "republic of kazakhstan": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "republic of kenya": {
    "name": "Kenya",
    "normalizedName": "kenya",
    "iso3": "KEN",
    "population": {
      "year": 2024,
      "value": 56432944
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 120339557905.932
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4676669412723
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1231306436.54642
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "republic of kiribati": {
    "name": "Kiribati",
    "normalizedName": "kiribati",
    "iso3": "KIR",
    "population": {
      "year": 2024,
      "value": 134518
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 307862564.489711
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 11.4550652843384
    }
  },
  "republic of korea": {
    "name": "Korea, Rep.",
    "normalizedName": "korea rep",
    "iso3": "KOR",
    "population": {
      "year": 2024,
      "value": 51751065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1875388209406.8
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9025438024037
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 47571318596.7228
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 569000
    }
  },
  "republic of latvia": {
    "name": "Latvia",
    "normalizedName": "latvia",
    "iso3": "LVA",
    "population": {
      "year": 2024,
      "value": 1866124
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 43684254432.3609
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.4909914229206
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1425694079.36724
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "republic of liberia": {
    "name": "Liberia",
    "normalizedName": "liberia",
    "iso3": "LBR",
    "population": {
      "year": 2024,
      "value": 5612817
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4779300900
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.652179108455
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 33825000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "republic of lithuania": {
    "name": "Lithuania",
    "normalizedName": "lithuania",
    "iso3": "LTU",
    "population": {
      "year": 2024,
      "value": 2888278
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 84869215513.3648
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.394637462385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2627474141.71702
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 37000
    }
  },
  "republic of madagascar": {
    "name": "Madagascar",
    "normalizedName": "madagascar",
    "iso3": "MDG",
    "population": {
      "year": 2024,
      "value": 31964956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17420501490.1231
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7896189214419
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 121634246.7323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "republic of malawi": {
    "name": "Malawi",
    "normalizedName": "malawi",
    "iso3": "MWI",
    "population": {
      "year": 2024,
      "value": 21655286
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11316411329.4619
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.0687636556069
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 117589994.544906
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "republic of mali": {
    "name": "Mali",
    "normalizedName": "mali",
    "iso3": "MLI",
    "population": {
      "year": 2024,
      "value": 24478595
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 26794747239.8805
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.4585096624927
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 929278520.861402
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "republic of malta": {
    "name": "Malta",
    "normalizedName": "malta",
    "iso3": "MLT",
    "population": {
      "year": 2024,
      "value": 568847
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 24971574502.4475
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6647509488158
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 109254896.361343
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "republic of mauritius": {
    "name": "Mauritius",
    "normalizedName": "mauritius",
    "iso3": "MUS",
    "population": {
      "year": 2024,
      "value": 1245779
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14937861786.17
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.7933931023342
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23009853.3257139
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "republic of moldova": {
    "name": "Moldova",
    "normalizedName": "moldova",
    "iso3": "MDA",
    "population": {
      "year": 2024,
      "value": 2402306
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18200340853.6517
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7804760610209
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 110725502.000124
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "republic of mozambique": {
    "name": "Mozambique",
    "normalizedName": "mozambique",
    "iso3": "MOZ",
    "population": {
      "year": 2024,
      "value": 34631766
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22745341305.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.9003012294797
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 450448587.393598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "republic of namibia": {
    "name": "Namibia",
    "normalizedName": "namibia",
    "iso3": "NAM",
    "population": {
      "year": 2024,
      "value": 3030131
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13372354511.716
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.8634821730246
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 362392304.29255
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "republic of nauru": {
    "name": "Nauru",
    "normalizedName": "nauru",
    "iso3": "NRU",
    "population": {
      "year": 2024,
      "value": 11947
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 162588620.632234
    }
  },
  "republic of nicaragua": {
    "name": "Nicaragua",
    "normalizedName": "nicaragua",
    "iso3": "NIC",
    "population": {
      "year": 2024,
      "value": 6916140
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19693982967.5926
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.5567949801144
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 105264016.309888
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "republic of niger": {
    "name": "Niger",
    "normalizedName": "niger",
    "iso3": "NER",
    "population": {
      "year": 2024,
      "value": 27032412
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19876128485.7857
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5682015922691
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 435880522.487372
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "republic of north macedonia": {
    "name": "North Macedonia",
    "normalizedName": "north macedonia",
    "iso3": "MKD",
    "population": {
      "year": 2024,
      "value": 1824359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16951682245.4202
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0675864525462
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 353684979.985732
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "republic of palau": {
    "name": "Palau",
    "normalizedName": "palau",
    "iso3": "PLW",
    "population": {
      "year": 2024,
      "value": 17695
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 276733062.744141
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 10.0673824813859
    }
  },
  "republic of panama": {
    "name": "Panama",
    "normalizedName": "panama",
    "iso3": "PAN",
    "population": {
      "year": 2024,
      "value": 4515577
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 86523959131.7472
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035525177363
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "republic of paraguay": {
    "name": "Paraguay",
    "normalizedName": "paraguay",
    "iso3": "PRY",
    "population": {
      "year": 2024,
      "value": 6929153
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 44458118397.4445
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.4816951610773
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 413971348.08491
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 29000
    }
  },
  "republic of peru": {
    "name": "Peru",
    "normalizedName": "peru",
    "iso3": "PER",
    "population": {
      "year": 2024,
      "value": 34217848
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 289221969062.941
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9723838777869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2565268613.71996
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "republic of poland": {
    "name": "Poland",
    "normalizedName": "poland",
    "iso3": "POL",
    "population": {
      "year": 2024,
      "value": 36559233
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 917767106146.761
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.2480779716168
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 38000728652.37
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 189000
    }
  },
  "republic of rwanda": {
    "name": "Rwanda",
    "normalizedName": "rwanda",
    "iso3": "RWA",
    "population": {
      "year": 2024,
      "value": 14256567
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14251642235.0968
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9658580178961
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 175924380.585353
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 35000
    }
  },
  "republic of san marino": {
    "name": "San Marino",
    "normalizedName": "san marino",
    "iso3": "SMR",
    "population": {
      "year": 2024,
      "value": 33977
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 2027527227.831
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 35.7653533988989
    }
  },
  "republic of senegal": {
    "name": "Senegal",
    "normalizedName": "senegal",
    "iso3": "SEN",
    "population": {
      "year": 2024,
      "value": 18501984
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 32808056600.9436
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.0130798228271
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 514941285.308382
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "republic of serbia": {
    "name": "Serbia",
    "normalizedName": "serbia",
    "iso3": "SRB",
    "population": {
      "year": 2024,
      "value": 6586476
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90097765959.1114
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0721503113166
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2322830101.6066
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 32000
    }
  },
  "republic of seychelles": {
    "name": "Seychelles",
    "normalizedName": "seychelles",
    "iso3": "SYC",
    "population": {
      "year": 2024,
      "value": 121354
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2167239562.46013
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.2929752814172
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 26860869.6918082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "republic of sierra leone": {
    "name": "Sierra Leone",
    "normalizedName": "sierra leone",
    "iso3": "SLE",
    "population": {
      "year": 2024,
      "value": 8642022
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6971127235.3123
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5643098606236
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36447048.8625476
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "republic of singapore": {
    "name": "Singapore",
    "normalizedName": "singapore",
    "iso3": "SGP",
    "population": {
      "year": 2024,
      "value": 6036860
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 547386645891.847
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.3773151202135
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15061025802.2031
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 59000
    }
  },
  "republic of slovenia": {
    "name": "Slovenia",
    "normalizedName": "slovenia",
    "iso3": "SVN",
    "population": {
      "year": 2024,
      "value": 2127400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 72972015197.3859
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0665685208903
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 951904999.881012
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "republic of south africa": {
    "name": "South Africa",
    "normalizedName": "south africa",
    "iso3": "ZAF",
    "population": {
      "year": 2024,
      "value": 64007187
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 401144998373.585
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.3105308888817
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2835956043.23652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 89000
    }
  },
  "republic of south sudan": {
    "name": "South Sudan",
    "normalizedName": "south sudan",
    "iso3": "SSD",
    "population": {
      "year": 2024,
      "value": 11943408
    },
    "gdpCurrentUsd": {
      "year": 2015,
      "value": 11997800760.2242
    },
    "industryShareOfGdp": {
      "year": 2015,
      "value": 33.0945353993221
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2027890373.09995
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 53000
    }
  },
  "republic of suriname": {
    "name": "Suriname",
    "normalizedName": "suriname",
    "iso3": "SUR",
    "population": {
      "year": 2024,
      "value": 634431
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4416775112.09627
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.0514487718833
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "republic of tajikistan": {
    "name": "Tajikistan",
    "normalizedName": "tajikistan",
    "iso3": "TJK",
    "population": {
      "year": 2024,
      "value": 10590927
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14204575548.5536
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 33.6387708593471
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 246393473.020582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17000
    }
  },
  "republic of the congo": {
    "name": "Congo, Rep.",
    "normalizedName": "congo rep",
    "iso3": "COG",
    "population": {
      "year": 2024,
      "value": 6332961
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15719986076.6464
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 40.121557238814
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 182044402.521739
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "republic of the gambia": {
    "name": "Gambia, The",
    "normalizedName": "gambia the",
    "iso3": "GMB",
    "population": {
      "year": 2024,
      "value": 2759988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2404888749.21907
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.3332836096686
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 14433677.7042713
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "republic of the maldives": {
    "name": "Maldives",
    "normalizedName": "maldives",
    "iso3": "MDV",
    "population": {
      "year": 2024,
      "value": 527799
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 7061608267.25451
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.19750765842896
    },
    "armedForcesPersonnel": {
      "year": 2000,
      "value": 5000
    }
  },
  "republic of the marshall islands": {
    "name": "Marshall Islands",
    "normalizedName": "marshall islands",
    "iso3": "MHL",
    "population": {
      "year": 2024,
      "value": 37548
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 290108489.990234
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.1762033498926
    }
  },
  "republic of the philippines": {
    "name": "Philippines",
    "normalizedName": "philippines",
    "iso3": "PHL",
    "population": {
      "year": 2024,
      "value": 115843670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 461617509782.355
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.6939779931321
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6117535232.86185
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 157000
    }
  },
  "republic of the sudan": {
    "name": "Sudan",
    "normalizedName": "sudan",
    "iso3": "SDN",
    "population": {
      "year": 2024,
      "value": 50448963
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49672435513.1126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.1519847472801
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 375212619.388697
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 144000
    }
  },
  "republic of the union of myanmar": {
    "name": "Myanmar",
    "normalizedName": "myanmar",
    "iso3": "MMR",
    "population": {
      "year": 2024,
      "value": 54500091
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 74068349523.8095
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.8123706470066
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5011272415.12673
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 463000
    }
  },
  "republic of trinidad and tobago": {
    "name": "Trinidad and Tobago",
    "normalizedName": "trinidad and tobago",
    "iso3": "TTO",
    "population": {
      "year": 2024,
      "value": 1368333
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25633544529.4849
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.6437057869849
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 234544782.155796
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5000
    }
  },
  "republic of tunisia": {
    "name": "Tunisia",
    "normalizedName": "tunisia",
    "iso3": "TUN",
    "population": {
      "year": 2024,
      "value": 12277109
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51332285656.5422
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.5572512872385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1313683263.15451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 48000
    }
  },
  "republic of turkey": {
    "name": "Turkiye",
    "normalizedName": "turkiye",
    "iso3": "TUR",
    "population": {
      "year": 2024,
      "value": 85518661
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1359123768774.12
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035682450148
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24978735534.6038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 512000
    }
  },
  "republic of uganda": {
    "name": "Uganda",
    "normalizedName": "uganda",
    "iso3": "UGA",
    "population": {
      "year": 2024,
      "value": 50015092
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53911907086.1525
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.8658125296098
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1116761828.70832
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 46000
    }
  },
  "republic of uzbekistan": {
    "name": "Uzbekistan",
    "normalizedName": "uzbekistan",
    "iso3": "UZB",
    "population": {
      "year": 2024,
      "value": 36361859
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 114965293466.611
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.8097631182563
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1440385072.20752
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 68000
    }
  },
  "republic of vanuatu": {
    "name": "Vanuatu",
    "normalizedName": "vanuatu",
    "iso3": "VUT",
    "population": {
      "year": 2024,
      "value": 327777
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1117972034.22642
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 7.37210563507584
    }
  },
  "republic of yemen": {
    "name": "Yemen, Rep.",
    "normalizedName": "yemen rep",
    "iso3": "YEM",
    "population": {
      "year": 2024,
      "value": 40583164
    },
    "gdpCurrentUsd": {
      "year": 2018,
      "value": 21606160663.0318
    },
    "industryShareOfGdp": {
      "year": 2018,
      "value": 25.4429978433173
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 1714830843.68747
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 40000
    }
  },
  "republic of zambia": {
    "name": "Zambia",
    "normalizedName": "zambia",
    "iso3": "ZMB",
    "population": {
      "year": 2024,
      "value": 21314956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25303185342.2511
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.2465830565142
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 349668209.787907
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "republic of zimbabwe": {
    "name": "Zimbabwe",
    "normalizedName": "zimbabwe",
    "iso3": "ZWE",
    "population": {
      "year": 2024,
      "value": 16634373
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 41539411516.4448
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.9926113141619
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 98394292.7162675
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 51000
    }
  },
  "republica argentina": {
    "name": "Argentina",
    "normalizedName": "argentina",
    "iso3": "ARG",
    "population": {
      "year": 2024,
      "value": 45696159
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 638365455340.04
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.9965975604249
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4177618452.20522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 103000
    }
  },
  "republica bolivariana de venezuela": {
    "name": "Venezuela, RB",
    "normalizedName": "venezuela rb",
    "iso3": "VEN",
    "population": {
      "year": 2024,
      "value": 28405543
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 119802963257.783
    },
    "industryShareOfGdp": {
      "year": 2011,
      "value": 48.6321324133785
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 343000
    }
  },
  "republica da guine bissau": {
    "name": "Guinea-Bissau",
    "normalizedName": "guinea bissau",
    "iso3": "GNB",
    "population": {
      "year": 2024,
      "value": 2201352
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2218393804.54798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.6143788633346
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 25292392.1705683
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "republica da guine equatorial": {
    "name": "Equatorial Guinea",
    "normalizedName": "equatorial guinea",
    "iso3": "GNQ",
    "population": {
      "year": 2024,
      "value": 1892516
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12765777677.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 45.7526505675476
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 113135237.554975
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "republica de angola": {
    "name": "Angola",
    "normalizedName": "angola",
    "iso3": "AGO",
    "population": {
      "year": 2024,
      "value": 37885849
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 100998916781.079
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.56731745622
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 922050813.886942
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 117000
    }
  },
  "republica de cabo verde": {
    "name": "Cabo Verde",
    "normalizedName": "cabo verde",
    "iso3": "CPV",
    "population": {
      "year": 2024,
      "value": 524877
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2725414150.72735
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.6673986664263
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16827224.9254434
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "republica de chile": {
    "name": "Chile",
    "normalizedName": "chile",
    "iso3": "CHL",
    "population": {
      "year": 2024,
      "value": 19764771
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 330267137371.592
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.0858422756464
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5105441707.26122
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 114000
    }
  },
  "republica de colombia": {
    "name": "Colombia",
    "normalizedName": "colombia",
    "iso3": "COL",
    "population": {
      "year": 2024,
      "value": 52886363
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 418818154879.271
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0607806747001
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15096259111.9062
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 428000
    }
  },
  "republica de costa rica": {
    "name": "Costa Rica",
    "normalizedName": "costa rica",
    "iso3": "CRI",
    "population": {
      "year": 2024,
      "value": 5129910
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 95350423176.5962
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.7069225452506
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "republica de cuba": {
    "name": "Cuba",
    "normalizedName": "cuba",
    "iso3": "CUB",
    "population": {
      "year": 2024,
      "value": 10979783
    },
    "gdpCurrentUsd": {
      "year": 2020,
      "value": 107352000000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.8481550383595
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 128609126.95598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 76000
    }
  },
  "republica de el salvador": {
    "name": "El Salvador",
    "normalizedName": "el salvador",
    "iso3": "SLV",
    "population": {
      "year": 2024,
      "value": 6338193
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 35364960000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4383118205139
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 425200000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "republica de guinea ecuatorial": {
    "name": "Equatorial Guinea",
    "normalizedName": "equatorial guinea",
    "iso3": "GNQ",
    "population": {
      "year": 2024,
      "value": 1892516
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12765777677.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 45.7526505675476
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 113135237.554975
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "republica de honduras": {
    "name": "Honduras",
    "normalizedName": "honduras",
    "iso3": "HND",
    "population": {
      "year": 2024,
      "value": 10825703
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 37093565854.0437
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.1259397552196
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 581271651.183095
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 23000
    }
  },
  "republica de mocambique": {
    "name": "Mozambique",
    "normalizedName": "mozambique",
    "iso3": "MOZ",
    "population": {
      "year": 2024,
      "value": 34631766
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 22745341305.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.9003012294797
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 450448587.393598
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 11000
    }
  },
  "republica de nicaragua": {
    "name": "Nicaragua",
    "normalizedName": "nicaragua",
    "iso3": "NIC",
    "population": {
      "year": 2024,
      "value": 6916140
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19693982967.5926
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.5567949801144
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 105264016.309888
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "republica de panama": {
    "name": "Panama",
    "normalizedName": "panama",
    "iso3": "PAN",
    "population": {
      "year": 2024,
      "value": 4515577
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 86523959131.7472
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035525177363
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "republica del ecuador": {
    "name": "Ecuador",
    "normalizedName": "ecuador",
    "iso3": "ECU",
    "population": {
      "year": 2024,
      "value": 18135478
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 124676074700
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 26.5126558399741
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2698000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "republica del paraguay": {
    "name": "Paraguay",
    "normalizedName": "paraguay",
    "iso3": "PRY",
    "population": {
      "year": 2024,
      "value": 6929153
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 44458118397.4445
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.4816951610773
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 413971348.08491
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 29000
    }
  },
  "republica del peru": {
    "name": "Peru",
    "normalizedName": "peru",
    "iso3": "PER",
    "population": {
      "year": 2024,
      "value": 34217848
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 289221969062.941
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9723838777869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2565268613.71996
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 158000
    }
  },
  "republica democratica de sao tome e principe": {
    "name": "Sao Tome and Principe",
    "normalizedName": "sao tome and principe",
    "iso3": "STP",
    "population": {
      "year": 2024,
      "value": 235536
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 822154621.088897
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 2.83446203881425
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 1000
    }
  },
  "republica democratica de timor leste": {
    "name": "Timor-Leste",
    "normalizedName": "timor leste",
    "iso3": "TLS",
    "population": {
      "year": 2024,
      "value": 1400638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1865608515.41321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.8214186288296
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46400000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "republica federativa do brasil": {
    "name": "Brazil",
    "normalizedName": "brazil",
    "iso3": "BRA",
    "population": {
      "year": 2024,
      "value": 211998573
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2185821648943.86
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9406935313888
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 20947723265.0291
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 762000
    }
  },
  "republica moldova": {
    "name": "Moldova",
    "normalizedName": "moldova",
    "iso3": "MDA",
    "population": {
      "year": 2024,
      "value": 2402306
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18200340853.6517
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7804760610209
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 110725502.000124
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 6000
    }
  },
  "republica oriental del uruguay": {
    "name": "Uruguay",
    "normalizedName": "uruguay",
    "iso3": "URY",
    "population": {
      "year": 2024,
      "value": 3386588
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 80961511073.5797
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7572573016825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1736764487.451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "republica portuguesa": {
    "name": "Portugal",
    "normalizedName": "portugal",
    "iso3": "PRT",
    "population": {
      "year": 2024,
      "value": 10694681
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 313271185085.102
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.6896910617551
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 4641618584.64707
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 52000
    }
  },
  "republiek suriname": {
    "name": "Suriname",
    "normalizedName": "suriname",
    "iso3": "SUR",
    "population": {
      "year": 2024,
      "value": 634431
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4416775112.09627
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.0514487718833
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "republik indonesia": {
    "name": "Indonesia",
    "normalizedName": "indonesia",
    "iso3": "IDN",
    "population": {
      "year": 2024,
      "value": 283487931
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1396300098190.97
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 39.3184857249869
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 11042843809.9082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 676000
    }
  },
  "republik singapura": {
    "name": "Singapore",
    "normalizedName": "singapore",
    "iso3": "SGP",
    "population": {
      "year": 2024,
      "value": 6036860
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 547386645891.847
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.3773151202135
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15061025802.2031
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 59000
    }
  },
  "republika demokratika timor leste": {
    "name": "Timor-Leste",
    "normalizedName": "timor leste",
    "iso3": "TLS",
    "population": {
      "year": 2024,
      "value": 1400638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1865608515.41321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.8214186288296
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46400000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "republika hrvatska": {
    "name": "Croatia",
    "normalizedName": "croatia",
    "iso3": "HRV",
    "population": {
      "year": 2024,
      "value": 3866200
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 92983810328.9088
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.1915825783267
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1629055602.0691
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "republika ng pilipinas": {
    "name": "Philippines",
    "normalizedName": "philippines",
    "iso3": "PHL",
    "population": {
      "year": 2024,
      "value": 115843670
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 461617509782.355
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.6939779931321
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6117535232.86185
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 157000
    }
  },
  "republika slovenija": {
    "name": "Slovenia",
    "normalizedName": "slovenia",
    "iso3": "SVN",
    "population": {
      "year": 2024,
      "value": 2127400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 72972015197.3859
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0665685208903
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 951904999.881012
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "republika srbija": {
    "name": "Serbia",
    "normalizedName": "serbia",
    "iso3": "SRB",
    "population": {
      "year": 2024,
      "value": 6586476
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90097765959.1114
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0721503113166
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2322830101.6066
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 32000
    }
  },
  "republika yuburundi": {
    "name": "Burundi",
    "normalizedName": "burundi",
    "iso3": "BDI",
    "population": {
      "year": 2024,
      "value": 14047786
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3082433067.32634
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.6555373481347
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 171829784.578258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 31000
    }
  },
  "republiken finland": {
    "name": "Finland",
    "normalizedName": "finland",
    "iso3": "FIN",
    "population": {
      "year": 2024,
      "value": 5619911
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 298696961297.656
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7842138257665
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6987848067.30834
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "republique centrafricaine": {
    "name": "Central African Republic",
    "normalizedName": "central african republic",
    "iso3": "CAF",
    "population": {
      "year": 2024,
      "value": 5330690
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2751494281.06887
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.0334561668613
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 71174969.9459274
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "republique de cote divoire": {
    "name": "Cote d'Ivoire",
    "normalizedName": "cote divoire",
    "iso3": "CIV",
    "population": {
      "year": 2024,
      "value": 31934230
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 87113179149.284
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0438599104554
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 658353218.218127
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27000
    }
  },
  "republique de djibouti": {
    "name": "Djibouti",
    "normalizedName": "djibouti",
    "iso3": "DJI",
    "population": {
      "year": 2024,
      "value": 1168722
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4152145939.98458
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.913892950777
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 36274835.2755161
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "republique de guinee": {
    "name": "Guinea",
    "normalizedName": "guinea",
    "iso3": "GIN",
    "population": {
      "year": 2024,
      "value": 14754785
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25008678293.4084
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.1163848517075
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 562455950.499682
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 13000
    }
  },
  "republique de guinee equatoriale": {
    "name": "Equatorial Guinea",
    "normalizedName": "equatorial guinea",
    "iso3": "GNQ",
    "population": {
      "year": 2024,
      "value": 1892516
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 12765777677.0622
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 45.7526505675476
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 113135237.554975
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "republique de madagascar": {
    "name": "Madagascar",
    "normalizedName": "madagascar",
    "iso3": "MDG",
    "population": {
      "year": 2024,
      "value": 31964956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 17420501490.1231
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7896189214419
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 121634246.7323
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "republique de maurice": {
    "name": "Mauritius",
    "normalizedName": "mauritius",
    "iso3": "MUS",
    "population": {
      "year": 2024,
      "value": 1245779
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14937861786.17
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.7933931023342
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23009853.3257139
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3000
    }
  },
  "republique de vanuatu": {
    "name": "Vanuatu",
    "normalizedName": "vanuatu",
    "iso3": "VUT",
    "population": {
      "year": 2024,
      "value": 327777
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1117972034.22642
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 7.37210563507584
    }
  },
  "republique des seychelles": {
    "name": "Seychelles",
    "normalizedName": "seychelles",
    "iso3": "SYC",
    "population": {
      "year": 2024,
      "value": 121354
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2167239562.46013
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.2929752814172
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 26860869.6918082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "republique dhaiti": {
    "name": "Haiti",
    "normalizedName": "haiti",
    "iso3": "HTI",
    "population": {
      "year": 2024,
      "value": 11772557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25224154990.7946
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.3589256118432
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 19751091.2623219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1000
    }
  },
  "republique du benin": {
    "name": "Benin",
    "normalizedName": "benin",
    "iso3": "BEN",
    "population": {
      "year": 2024,
      "value": 14462724
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 21482643706.4249
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3838276050023
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 154107719.732787
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 12000
    }
  },
  "republique du burundi": {
    "name": "Burundi",
    "normalizedName": "burundi",
    "iso3": "BDI",
    "population": {
      "year": 2024,
      "value": 14047786
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3082433067.32634
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.6555373481347
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 171829784.578258
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 31000
    }
  },
  "republique du cameroun": {
    "name": "Cameroon",
    "normalizedName": "cameroon",
    "iso3": "CMR",
    "population": {
      "year": 2024,
      "value": 29123744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53296694320.2057
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.2350957105105
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 534852005.33635
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 34000
    }
  },
  "republique du mali": {
    "name": "Mali",
    "normalizedName": "mali",
    "iso3": "MLI",
    "population": {
      "year": 2024,
      "value": 24478595
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 26794747239.8805
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.4585096624927
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 929278520.861402
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "republique du rwanda": {
    "name": "Rwanda",
    "normalizedName": "rwanda",
    "iso3": "RWA",
    "population": {
      "year": 2024,
      "value": 14256567
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14251642235.0968
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9658580178961
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 175924380.585353
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 35000
    }
  },
  "republique du senegal": {
    "name": "Senegal",
    "normalizedName": "senegal",
    "iso3": "SEN",
    "population": {
      "year": 2024,
      "value": 18501984
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 32808056600.9436
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.0130798228271
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 514941285.308382
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "republique du tchad": {
    "name": "Chad",
    "normalizedName": "chad",
    "iso3": "TCD",
    "population": {
      "year": 2024,
      "value": 20299123
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19518819751.283
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.6836279280408
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 557711240.140698
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 45000
    }
  },
  "republique francaise": {
    "name": "France",
    "normalizedName": "france",
    "iso3": "FRA",
    "population": {
      "year": 2024,
      "value": 68551653
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3160442622465.08
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.2101481972036
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64675015306.1997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 304000
    }
  },
  "republique gabonaise": {
    "name": "Gabon",
    "normalizedName": "gabon",
    "iso3": "GAB",
    "population": {
      "year": 2024,
      "value": 2538952
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 20895684425.6752
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 52.9002411654134
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 319095920.726509
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "republique togolaise": {
    "name": "Togo",
    "normalizedName": "togo",
    "iso3": "TGO",
    "population": {
      "year": 2024,
      "value": 9515236
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10651180146.531
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.4297482322341
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 195347349.222552
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "repubulika yu rwanda": {
    "name": "Rwanda",
    "normalizedName": "rwanda",
    "iso3": "RWA",
    "population": {
      "year": 2024,
      "value": 14256567
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14251642235.0968
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9658580178961
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 175924380.585353
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 35000
    }
  },
  "respublika kazakhstan": {
    "name": "Kazakhstan",
    "normalizedName": "kazakhstan",
    "iso3": "KAZ",
    "population": {
      "year": 2024,
      "value": 20592571
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 291480274648.826
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.112807813811
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1208967905.89819
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "ribaberiki kiribati": {
    "name": "Kiribati",
    "normalizedName": "kiribati",
    "iso3": "KIR",
    "population": {
      "year": 2024,
      "value": 134518
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 307862564.489711
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 11.4550652843384
    }
  },
  "ripablik blong vanuatu": {
    "name": "Vanuatu",
    "normalizedName": "vanuatu",
    "iso3": "VUT",
    "population": {
      "year": 2024,
      "value": 327777
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1117972034.22642
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 7.37210563507584
    }
  },
  "ripublik naoero": {
    "name": "Nauru",
    "normalizedName": "nauru",
    "iso3": "NRU",
    "population": {
      "year": 2024,
      "value": 11947
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 162588620.632234
    }
  },
  "ro": {
    "name": "Romania",
    "normalizedName": "romania",
    "iso3": "ROU",
    "population": {
      "year": 2024,
      "value": 19051804
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 382564217988.866
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2544803034454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8715729594.3219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 128000
    }
  },
  "romania": {
    "name": "Romania",
    "normalizedName": "romania",
    "iso3": "ROU",
    "population": {
      "year": 2024,
      "value": 19051804
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 382564217988.866
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2544803034454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8715729594.3219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 128000
    }
  },
  "roumania": {
    "name": "Romania",
    "normalizedName": "romania",
    "iso3": "ROU",
    "population": {
      "year": 2024,
      "value": 19051804
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 382564217988.866
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2544803034454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8715729594.3219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 128000
    }
  },
  "royaume de belgique": {
    "name": "Belgium",
    "normalizedName": "belgium",
    "iso3": "BEL",
    "population": {
      "year": 2024,
      "value": 11858610
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 671370081636.406
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 18.7357058631394
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8561520105.74799
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 24000
    }
  },
  "rs": {
    "name": "Serbia",
    "normalizedName": "serbia",
    "iso3": "SRB",
    "population": {
      "year": 2024,
      "value": 6586476
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90097765959.1114
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0721503113166
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2322830101.6066
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 32000
    }
  },
  "rsa": {
    "name": "South Africa",
    "normalizedName": "south africa",
    "iso3": "ZAF",
    "population": {
      "year": 2024,
      "value": 64007187
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 401144998373.585
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.3105308888817
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2835956043.23652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 89000
    }
  },
  "ru": {
    "name": "Russian Federation",
    "normalizedName": "russian federation",
    "iso3": "RUS",
    "population": {
      "year": 2024,
      "value": 143533851
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2173835806671.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7201326538798
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 148967275140.483
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1454000
    }
  },
  "rumania": {
    "name": "Romania",
    "normalizedName": "romania",
    "iso3": "ROU",
    "population": {
      "year": 2024,
      "value": 19051804
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 382564217988.866
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2544803034454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 8715729594.3219
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 128000
    }
  },
  "russia": {
    "name": "Russian Federation",
    "normalizedName": "russian federation",
    "iso3": "RUS",
    "population": {
      "year": 2024,
      "value": 143533851
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2173835806671.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7201326538798
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 148967275140.483
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1454000
    }
  },
  "russian federation": {
    "name": "Russian Federation",
    "normalizedName": "russian federation",
    "iso3": "RUS",
    "population": {
      "year": 2024,
      "value": 143533851
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2173835806671.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 30.7201326538798
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 148967275140.483
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1454000
    }
  },
  "rw": {
    "name": "Rwanda",
    "normalizedName": "rwanda",
    "iso3": "RWA",
    "population": {
      "year": 2024,
      "value": 14256567
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14251642235.0968
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9658580178961
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 175924380.585353
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 35000
    }
  },
  "rwanda": {
    "name": "Rwanda",
    "normalizedName": "rwanda",
    "iso3": "RWA",
    "population": {
      "year": 2024,
      "value": 14256567
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14251642235.0968
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.9658580178961
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 175924380.585353
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 35000
    }
  },
  "rzeczpospolita polska": {
    "name": "Poland",
    "normalizedName": "poland",
    "iso3": "POL",
    "population": {
      "year": 2024,
      "value": 36559233
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 917767106146.761
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 27.2480779716168
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 38000728652.37
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 189000
    }
  },
  "sa": {
    "name": "Saudi Arabia",
    "normalizedName": "saudi arabia",
    "iso3": "SAU",
    "population": {
      "year": 2024,
      "value": 35300280
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1239804533333.33
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.9344380522779
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 80330666666.6667
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 282000
    }
  },
  "saint kitts and nevis": {
    "name": "St. Kitts and Nevis",
    "normalizedName": "st kitts and nevis",
    "iso3": "KNA",
    "population": {
      "year": 2024,
      "value": 46843
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1122388888.88889
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.8513587091026
    }
  },
  "saint lucia": {
    "name": "St. Lucia",
    "normalizedName": "st lucia",
    "iso3": "LCA",
    "population": {
      "year": 2024,
      "value": 179744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2549062962.96296
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.75347513320073
    }
  },
  "saint martin": {
    "name": "St. Martin (French part)",
    "normalizedName": "st martin french part",
    "iso3": "MAF",
    "population": {
      "year": 2024,
      "value": 26129
    },
    "gdpCurrentUsd": {
      "year": 2021,
      "value": 649206262.847519
    }
  },
  "saint martin french part": {
    "name": "St. Martin (French part)",
    "normalizedName": "st martin french part",
    "iso3": "MAF",
    "population": {
      "year": 2024,
      "value": 26129
    },
    "gdpCurrentUsd": {
      "year": 2021,
      "value": 649206262.847519
    }
  },
  "saint vincent and the grenadines": {
    "name": "St. Vincent and the Grenadines",
    "normalizedName": "st vincent and the grenadines",
    "iso3": "VCT",
    "population": {
      "year": 2024,
      "value": 100616
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1157207407.40741
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.4209047323377
    }
  },
  "sakartvelo": {
    "name": "Georgia",
    "normalizedName": "georgia",
    "iso3": "GEO",
    "population": {
      "year": 2024,
      "value": 3699557
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 34189423544.9955
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.5837398345335
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 615864045.59285
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 26000
    }
  },
  "saltanat uman": {
    "name": "Oman",
    "normalizedName": "oman",
    "iso3": "OMN",
    "population": {
      "year": 2024,
      "value": 5281538
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 107137198769.386
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 54.1653226231175
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5988296488.94668
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "samoa": {
    "name": "Samoa",
    "normalizedName": "samoa",
    "iso3": "WSM",
    "population": {
      "year": 2024,
      "value": 218019
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1175749785.65113
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.5838860006744
    }
  },
  "samoa amelika": {
    "name": "American Samoa",
    "normalizedName": "american samoa",
    "iso3": "ASM",
    "population": {
      "year": 2024,
      "value": 46765
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 871000000
    }
  },
  "san marino": {
    "name": "San Marino",
    "normalizedName": "san marino",
    "iso3": "SMR",
    "population": {
      "year": 2024,
      "value": 33977
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 2027527227.831
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 35.7653533988989
    }
  },
  "sankattan siha na islas marianas": {
    "name": "Northern Mariana Islands",
    "normalizedName": "northern mariana islands",
    "iso3": "MNP",
    "population": {
      "year": 2024,
      "value": 44278
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 1096000000
    }
  },
  "sao tome and principe": {
    "name": "Sao Tome and Principe",
    "normalizedName": "sao tome and principe",
    "iso3": "STP",
    "population": {
      "year": 2024,
      "value": 235536
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 822154621.088897
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 2.83446203881425
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 1000
    }
  },
  "sarnam": {
    "name": "Suriname",
    "normalizedName": "suriname",
    "iso3": "SUR",
    "population": {
      "year": 2024,
      "value": 634431
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4416775112.09627
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.0514487718833
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "sathalanalat paxathipatai paxaxon lao": {
    "name": "Lao PDR",
    "normalizedName": "lao pdr",
    "iso3": "LAO",
    "population": {
      "year": 2024,
      "value": 7769819
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16502933121.3379
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0463781785597
    },
    "militaryExpenditureUsd": {
      "year": 2013,
      "value": 22677713.1196136
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 129000
    }
  },
  "saudi": {
    "name": "Saudi Arabia",
    "normalizedName": "saudi arabia",
    "iso3": "SAU",
    "population": {
      "year": 2024,
      "value": 35300280
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1239804533333.33
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.9344380522779
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 80330666666.6667
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 282000
    }
  },
  "saudi arabia": {
    "name": "Saudi Arabia",
    "normalizedName": "saudi arabia",
    "iso3": "SAU",
    "population": {
      "year": 2024,
      "value": 35300280
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1239804533333.33
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.9344380522779
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 80330666666.6667
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 282000
    }
  },
  "sb": {
    "name": "Solomon Islands",
    "normalizedName": "solomon islands",
    "iso3": "SLB",
    "population": {
      "year": 2024,
      "value": 819198
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1583964703.75061
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.3726706460022
    }
  },
  "sc": {
    "name": "Seychelles",
    "normalizedName": "seychelles",
    "iso3": "SYC",
    "population": {
      "year": 2024,
      "value": 121354
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2167239562.46013
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.2929752814172
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 26860869.6918082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "schweiz": {
    "name": "Switzerland",
    "normalizedName": "switzerland",
    "iso3": "CHE",
    "population": {
      "year": 2024,
      "value": 9005582
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 936564198048.516
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7247192539882
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6722303543.86997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "sd": {
    "name": "Sudan",
    "normalizedName": "sudan",
    "iso3": "SDN",
    "population": {
      "year": 2024,
      "value": 50448963
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49672435513.1126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.1519847472801
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 375212619.388697
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 144000
    }
  },
  "se": {
    "name": "Sweden",
    "normalizedName": "sweden",
    "iso3": "SWE",
    "population": {
      "year": 2024,
      "value": 10569709
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 603715224265.798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.6861135924505
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 12040289402.7522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "senegal": {
    "name": "Senegal",
    "normalizedName": "senegal",
    "iso3": "SEN",
    "population": {
      "year": 2024,
      "value": 18501984
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 32808056600.9436
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.0130798228271
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 514941285.308382
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "serbia": {
    "name": "Serbia",
    "normalizedName": "serbia",
    "iso3": "SRB",
    "population": {
      "year": 2024,
      "value": 6586476
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90097765959.1114
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0721503113166
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2322830101.6066
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 32000
    }
  },
  "seychelles": {
    "name": "Seychelles",
    "normalizedName": "seychelles",
    "iso3": "SYC",
    "population": {
      "year": 2024,
      "value": 121354
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2167239562.46013
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 12.2929752814172
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 26860869.6918082
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "sg": {
    "name": "Singapore",
    "normalizedName": "singapore",
    "iso3": "SGP",
    "population": {
      "year": 2024,
      "value": 6036860
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 547386645891.847
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.3773151202135
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15061025802.2031
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 59000
    }
  },
  "shqiperi": {
    "name": "Albania",
    "normalizedName": "albania",
    "iso3": "ALB",
    "population": {
      "year": 2024,
      "value": 2377128
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 27046429296.6673
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4011031082403
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 535472559.206879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "shqiperia": {
    "name": "Albania",
    "normalizedName": "albania",
    "iso3": "ALB",
    "population": {
      "year": 2024,
      "value": 2377128
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 27046429296.6673
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4011031082403
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 535472559.206879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "shqipnia": {
    "name": "Albania",
    "normalizedName": "albania",
    "iso3": "ALB",
    "population": {
      "year": 2024,
      "value": 2377128
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 27046429296.6673
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4011031082403
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 535472559.206879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "si": {
    "name": "Slovenia",
    "normalizedName": "slovenia",
    "iso3": "SVN",
    "population": {
      "year": 2024,
      "value": 2127400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 72972015197.3859
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0665685208903
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 951904999.881012
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "sierra leone": {
    "name": "Sierra Leone",
    "normalizedName": "sierra leone",
    "iso3": "SLE",
    "population": {
      "year": 2024,
      "value": 8642022
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6971127235.3123
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5643098606236
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36447048.8625476
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "singapore": {
    "name": "Singapore",
    "normalizedName": "singapore",
    "iso3": "SGP",
    "population": {
      "year": 2024,
      "value": 6036860
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 547386645891.847
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.3773151202135
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15061025802.2031
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 59000
    }
  },
  "singapura": {
    "name": "Singapore",
    "normalizedName": "singapore",
    "iso3": "SGP",
    "population": {
      "year": 2024,
      "value": 6036860
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 547386645891.847
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.3773151202135
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 15061025802.2031
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 59000
    }
  },
  "sint maarten": {
    "name": "Sint Maarten (Dutch part)",
    "normalizedName": "sint maarten dutch part",
    "iso3": "SXM",
    "population": {
      "year": 2024,
      "value": 43350
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1797836665.95136
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 6.02852472331512
    }
  },
  "sint maarten dutch part": {
    "name": "Sint Maarten (Dutch part)",
    "normalizedName": "sint maarten dutch part",
    "iso3": "SXM",
    "population": {
      "year": 2024,
      "value": 43350
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1797836665.95136
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 6.02852472331512
    }
  },
  "sk": {
    "name": "Slovak Republic",
    "normalizedName": "slovak republic",
    "iso3": "SVK",
    "population": {
      "year": 2024,
      "value": 5422069
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 140934076532.375
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.9374799550748
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2849224738.28021
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 18000
    }
  },
  "sl": {
    "name": "Sierra Leone",
    "normalizedName": "sierra leone",
    "iso3": "SLE",
    "population": {
      "year": 2024,
      "value": 8642022
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 6971127235.3123
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5643098606236
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 36447048.8625476
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 9000
    }
  },
  "slovak republic": {
    "name": "Slovak Republic",
    "normalizedName": "slovak republic",
    "iso3": "SVK",
    "population": {
      "year": 2024,
      "value": 5422069
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 140934076532.375
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.9374799550748
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2849224738.28021
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 18000
    }
  },
  "slovakia": {
    "name": "Slovak Republic",
    "normalizedName": "slovak republic",
    "iso3": "SVK",
    "population": {
      "year": 2024,
      "value": 5422069
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 140934076532.375
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.9374799550748
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2849224738.28021
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 18000
    }
  },
  "slovenia": {
    "name": "Slovenia",
    "normalizedName": "slovenia",
    "iso3": "SVN",
    "population": {
      "year": 2024,
      "value": 2127400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 72972015197.3859
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 29.0665685208903
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 951904999.881012
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 7000
    }
  },
  "slovenska republika": {
    "name": "Slovak Republic",
    "normalizedName": "slovak republic",
    "iso3": "SVK",
    "population": {
      "year": 2024,
      "value": 5422069
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 140934076532.375
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.9374799550748
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2849224738.28021
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 18000
    }
  },
  "sm": {
    "name": "San Marino",
    "normalizedName": "san marino",
    "iso3": "SMR",
    "population": {
      "year": 2024,
      "value": 33977
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 2027527227.831
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 35.7653533988989
    }
  },
  "small states": {
    "name": "Small states",
    "normalizedName": "small states",
    "iso3": "SST",
    "population": {
      "year": 2024,
      "value": 20193405
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 310642066645.913
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.6243590812621
    },
    "militaryExpenditureUsd": {
      "year": 2008,
      "value": 1792563515.43765
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 80000
    }
  },
  "sn": {
    "name": "Senegal",
    "normalizedName": "senegal",
    "iso3": "SEN",
    "population": {
      "year": 2024,
      "value": 18501984
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 32808056600.9436
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.0130798228271
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 514941285.308382
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 19000
    }
  },
  "so": {
    "name": "Somalia, Fed. Rep.",
    "normalizedName": "somalia fed rep",
    "iso3": "SOM",
    "population": {
      "year": 2024,
      "value": 19009151
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11967000000
    },
    "industryShareOfGdp": {
      "year": 1986,
      "value": 9.65642836480582
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201854000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 14000
    }
  },
  "socialist republic of vietnam": {
    "name": "Viet Nam",
    "normalizedName": "viet nam",
    "iso3": "VNM",
    "population": {
      "year": 2024,
      "value": 100987686
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 476388230307.175
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.6414652034249
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 5500000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 522000
    }
  },
  "solomon islands": {
    "name": "Solomon Islands",
    "normalizedName": "solomon islands",
    "iso3": "SLB",
    "population": {
      "year": 2024,
      "value": 819198
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1583964703.75061
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.3726706460022
    }
  },
  "somalia": {
    "name": "Somalia, Fed. Rep.",
    "normalizedName": "somalia fed rep",
    "iso3": "SOM",
    "population": {
      "year": 2024,
      "value": 19009151
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11967000000
    },
    "industryShareOfGdp": {
      "year": 1986,
      "value": 9.65642836480582
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201854000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 14000
    }
  },
  "somalia fed rep": {
    "name": "Somalia, Fed. Rep.",
    "normalizedName": "somalia fed rep",
    "iso3": "SOM",
    "population": {
      "year": 2024,
      "value": 19009151
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 11967000000
    },
    "industryShareOfGdp": {
      "year": 1986,
      "value": 9.65642836480582
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 201854000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 14000
    }
  },
  "somers isles": {
    "name": "Bermuda",
    "normalizedName": "bermuda",
    "iso3": "BMU",
    "population": {
      "year": 2024,
      "value": 64636
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 9233600000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 4.63917441657433
    }
  },
  "south africa": {
    "name": "South Africa",
    "normalizedName": "south africa",
    "iso3": "ZAF",
    "population": {
      "year": 2024,
      "value": 64007187
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 401144998373.585
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.3105308888817
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2835956043.23652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 89000
    }
  },
  "south asia": {
    "name": "South Asia",
    "normalizedName": "south asia",
    "iso3": "SAS",
    "population": {
      "year": 2024,
      "value": 1677384532
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4512296631866.32
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.4482842781708
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91920368329.151
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3724000
    }
  },
  "south asia ida and ibrd": {
    "name": "South Asia (IDA & IBRD)",
    "normalizedName": "south asia ida and ibrd",
    "iso3": "TSA",
    "population": {
      "year": 2024,
      "value": 1677384532
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4512296631866.31
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.4482842781708
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 91920368329.151
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 3724000
    }
  },
  "south korea": {
    "name": "Korea, Rep.",
    "normalizedName": "korea rep",
    "iso3": "KOR",
    "population": {
      "year": 2024,
      "value": 51751065
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1875388209406.8
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 33.9025438024037
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 47571318596.7228
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 569000
    }
  },
  "south sudan": {
    "name": "South Sudan",
    "normalizedName": "south sudan",
    "iso3": "SSD",
    "population": {
      "year": 2024,
      "value": 11943408
    },
    "gdpCurrentUsd": {
      "year": 2015,
      "value": 11997800760.2242
    },
    "industryShareOfGdp": {
      "year": 2015,
      "value": 33.0945353993221
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2027890373.09995
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 53000
    }
  },
  "spain": {
    "name": "Spain",
    "normalizedName": "spain",
    "iso3": "ESP",
    "population": {
      "year": 2024,
      "value": 48848840
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1725671652742.19
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.4537517327028
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24615397928.7413
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 199000
    }
  },
  "sr": {
    "name": "Suriname",
    "normalizedName": "suriname",
    "iso3": "SUR",
    "population": {
      "year": 2024,
      "value": 634431
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4416775112.09627
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.0514487718833
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "sranangron": {
    "name": "Suriname",
    "normalizedName": "suriname",
    "iso3": "SUR",
    "population": {
      "year": 2024,
      "value": 634431
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4416775112.09627
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.0514487718833
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "srbija": {
    "name": "Serbia",
    "normalizedName": "serbia",
    "iso3": "SRB",
    "population": {
      "year": 2024,
      "value": 6586476
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 90097765959.1114
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.0721503113166
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2322830101.6066
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 32000
    }
  },
  "sri lanka": {
    "name": "Sri Lanka",
    "normalizedName": "sri lanka",
    "iso3": "LKA",
    "population": {
      "year": 2024,
      "value": 21916000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 98963185509.6499
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5288051289463
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1333312353.41663
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 317000
    }
  },
  "ss": {
    "name": "South Sudan",
    "normalizedName": "south sudan",
    "iso3": "SSD",
    "population": {
      "year": 2024,
      "value": 11943408
    },
    "gdpCurrentUsd": {
      "year": 2015,
      "value": 11997800760.2242
    },
    "industryShareOfGdp": {
      "year": 2015,
      "value": 33.0945353993221
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2027890373.09995
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 53000
    }
  },
  "st": {
    "name": "Sao Tome and Principe",
    "normalizedName": "sao tome and principe",
    "iso3": "STP",
    "population": {
      "year": 2024,
      "value": 235536
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 822154621.088897
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 2.83446203881425
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 1000
    }
  },
  "st kitts and nevis": {
    "name": "St. Kitts and Nevis",
    "normalizedName": "st kitts and nevis",
    "iso3": "KNA",
    "population": {
      "year": 2024,
      "value": 46843
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1122388888.88889
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.8513587091026
    }
  },
  "st lucia": {
    "name": "St. Lucia",
    "normalizedName": "st lucia",
    "iso3": "LCA",
    "population": {
      "year": 2024,
      "value": 179744
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 2549062962.96296
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.75347513320073
    }
  },
  "st martin french part": {
    "name": "St. Martin (French part)",
    "normalizedName": "st martin french part",
    "iso3": "MAF",
    "population": {
      "year": 2024,
      "value": 26129
    },
    "gdpCurrentUsd": {
      "year": 2021,
      "value": 649206262.847519
    }
  },
  "st vincent and the grenadines": {
    "name": "St. Vincent and the Grenadines",
    "normalizedName": "st vincent and the grenadines",
    "iso3": "VCT",
    "population": {
      "year": 2024,
      "value": 100616
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1157207407.40741
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.4209047323377
    }
  },
  "state of eritrea": {
    "name": "Eritrea",
    "normalizedName": "eritrea",
    "iso3": "ERI",
    "population": {
      "year": 2024,
      "value": 3535603
    },
    "gdpCurrentUsd": {
      "year": 2011,
      "value": 2065001626.01626
    },
    "industryShareOfGdp": {
      "year": 2009,
      "value": 21.8193391437224
    },
    "militaryExpenditureUsd": {
      "year": 2003,
      "value": 181583668.998912
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 202000
    }
  },
  "state of israel": {
    "name": "Israel",
    "normalizedName": "israel",
    "iso3": "ISR",
    "population": {
      "year": 2024,
      "value": 9974400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 540379921261.681
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.3458552066585
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46505298369.3376
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 178000
    }
  },
  "state of kuwait": {
    "name": "Kuwait",
    "normalizedName": "kuwait",
    "iso3": "KWT",
    "population": {
      "year": 2024,
      "value": 4897263
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 160227273053.334
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 57.1268652520388
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 7792925565.71038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 25000
    }
  },
  "state of libya": {
    "name": "Libya",
    "normalizedName": "libya",
    "iso3": "LBY",
    "population": {
      "year": 2024,
      "value": 7381023
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 48487151215.345
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 73.4971404182672
    },
    "militaryExpenditureUsd": {
      "year": 2023,
      "value": 1573682777.31469
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "state of palestine": {
    "name": "West Bank and Gaza",
    "normalizedName": "west bank and gaza",
    "iso3": "PSE",
    "population": {
      "year": 2024,
      "value": 5289152
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13711100000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 15.5805444898279
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "state of qatar": {
    "name": "Qatar",
    "normalizedName": "qatar",
    "iso3": "QAT",
    "population": {
      "year": 2024,
      "value": 2857822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 219162637362.637
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 58.236268915653
    },
    "militaryExpenditureUsd": {
      "year": 2022,
      "value": 15412087912.0879
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "sub saharan africa": {
    "name": "Sub-Saharan Africa",
    "normalizedName": "sub saharan africa",
    "iso3": "SSF",
    "population": {
      "year": 2024,
      "value": 1291044964
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1979078503991.37
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2670056835849
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21674731700.4875
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1732000
    }
  },
  "sub saharan africa excluding high income": {
    "name": "Sub-Saharan Africa (excluding high income)",
    "normalizedName": "sub saharan africa excluding high income",
    "iso3": "SSA",
    "population": {
      "year": 2024,
      "value": 1158863843
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1827170966475.93
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2687148218965
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 20726205566.9311
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1594000
    }
  },
  "sub saharan africa ida and ibrd countries": {
    "name": "Sub-Saharan Africa (IDA & IBRD countries)",
    "normalizedName": "sub saharan africa ida and ibrd countries",
    "iso3": "TSS",
    "population": {
      "year": 2024,
      "value": 1291044964
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1979078503991.37
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.2670056835849
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 21674731700.4875
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1732000
    }
  },
  "sudan": {
    "name": "Sudan",
    "normalizedName": "sudan",
    "iso3": "SDN",
    "population": {
      "year": 2024,
      "value": 50448963
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 49672435513.1126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 23.1519847472801
    },
    "militaryExpenditureUsd": {
      "year": 2021,
      "value": 375212619.388697
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 144000
    }
  },
  "suid afrika": {
    "name": "South Africa",
    "normalizedName": "south africa",
    "iso3": "ZAF",
    "population": {
      "year": 2024,
      "value": 64007187
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 401144998373.585
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.3105308888817
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2835956043.23652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 89000
    }
  },
  "suisse": {
    "name": "Switzerland",
    "normalizedName": "switzerland",
    "iso3": "CHE",
    "population": {
      "year": 2024,
      "value": 9005582
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 936564198048.516
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7247192539882
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6722303543.86997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "sultanate of oman": {
    "name": "Oman",
    "normalizedName": "oman",
    "iso3": "OMN",
    "population": {
      "year": 2024,
      "value": 5281538
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 107137198769.386
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 54.1653226231175
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5988296488.94668
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 47000
    }
  },
  "suomen tasavalta": {
    "name": "Finland",
    "normalizedName": "finland",
    "iso3": "FIN",
    "population": {
      "year": 2024,
      "value": 5619911
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 298696961297.656
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7842138257665
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6987848067.30834
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "suomi": {
    "name": "Finland",
    "normalizedName": "finland",
    "iso3": "FIN",
    "population": {
      "year": 2024,
      "value": 5619911
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 298696961297.656
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.7842138257665
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6987848067.30834
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "suriname": {
    "name": "Suriname",
    "normalizedName": "suriname",
    "iso3": "SUR",
    "population": {
      "year": 2024,
      "value": 634431
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4416775112.09627
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.0514487718833
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "sv": {
    "name": "El Salvador",
    "normalizedName": "el salvador",
    "iso3": "SLV",
    "population": {
      "year": 2024,
      "value": 6338193
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 35364960000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.4383118205139
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 425200000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 42000
    }
  },
  "svizra": {
    "name": "Switzerland",
    "normalizedName": "switzerland",
    "iso3": "CHE",
    "population": {
      "year": 2024,
      "value": 9005582
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 936564198048.516
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7247192539882
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6722303543.86997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "svizzera": {
    "name": "Switzerland",
    "normalizedName": "switzerland",
    "iso3": "CHE",
    "population": {
      "year": 2024,
      "value": 9005582
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 936564198048.516
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7247192539882
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6722303543.86997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "swatini": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "swaziland": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "sweden": {
    "name": "Sweden",
    "normalizedName": "sweden",
    "iso3": "SWE",
    "population": {
      "year": 2024,
      "value": 10569709
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 603715224265.798
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 21.6861135924505
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 12040289402.7522
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 15000
    }
  },
  "swiss confederation": {
    "name": "Switzerland",
    "normalizedName": "switzerland",
    "iso3": "CHE",
    "population": {
      "year": 2024,
      "value": 9005582
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 936564198048.516
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7247192539882
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6722303543.86997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "switzerland": {
    "name": "Switzerland",
    "normalizedName": "switzerland",
    "iso3": "CHE",
    "population": {
      "year": 2024,
      "value": 9005582
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 936564198048.516
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.7247192539882
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 6722303543.86997
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 20000
    }
  },
  "sx": {
    "name": "Sint Maarten (Dutch part)",
    "normalizedName": "sint maarten dutch part",
    "iso3": "SXM",
    "population": {
      "year": 2024,
      "value": 43350
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1797836665.95136
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 6.02852472331512
    }
  },
  "sy": {
    "name": "Syrian Arab Republic",
    "normalizedName": "syrian arab republic",
    "iso3": "SYR",
    "population": {
      "year": 2024,
      "value": 24672760
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 23622827079.5047
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 12.0009587036365
    },
    "militaryExpenditureUsd": {
      "year": 2011,
      "value": 2494887483.1484
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 269000
    }
  },
  "syria": {
    "name": "Syrian Arab Republic",
    "normalizedName": "syrian arab republic",
    "iso3": "SYR",
    "population": {
      "year": 2024,
      "value": 24672760
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 23622827079.5047
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 12.0009587036365
    },
    "militaryExpenditureUsd": {
      "year": 2011,
      "value": 2494887483.1484
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 269000
    }
  },
  "syrian arab republic": {
    "name": "Syrian Arab Republic",
    "normalizedName": "syrian arab republic",
    "iso3": "SYR",
    "population": {
      "year": 2024,
      "value": 24672760
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 23622827079.5047
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 12.0009587036365
    },
    "militaryExpenditureUsd": {
      "year": 2011,
      "value": 2494887483.1484
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 269000
    }
  },
  "sz": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "tajikistan": {
    "name": "Tajikistan",
    "normalizedName": "tajikistan",
    "iso3": "TJK",
    "population": {
      "year": 2024,
      "value": 10590927
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14204575548.5536
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 33.6387708593471
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 246393473.020582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17000
    }
  },
  "tanzania": {
    "name": "Tanzania",
    "normalizedName": "tanzania",
    "iso3": "TZA",
    "population": {
      "year": 2024,
      "value": 68560157
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 78844405385.2195
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.5715529790176
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 920849885.868755
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "tanzania united republic of": {
    "name": "Tanzania",
    "normalizedName": "tanzania",
    "iso3": "TZA",
    "population": {
      "year": 2024,
      "value": 68560157
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 78844405385.2195
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.5715529790176
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 920849885.868755
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "tc": {
    "name": "Turks and Caicos Islands",
    "normalizedName": "turks and caicos islands",
    "iso3": "TCA",
    "population": {
      "year": 2024,
      "value": 46535
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1745378000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.33694592231597
    }
  },
  "tchad": {
    "name": "Chad",
    "normalizedName": "chad",
    "iso3": "TCD",
    "population": {
      "year": 2024,
      "value": 20299123
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19518819751.283
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.6836279280408
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 557711240.140698
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 45000
    }
  },
  "td": {
    "name": "Chad",
    "normalizedName": "chad",
    "iso3": "TCD",
    "population": {
      "year": 2024,
      "value": 20299123
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 19518819751.283
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.6836279280408
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 557711240.140698
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 45000
    }
  },
  "teta paraguai": {
    "name": "Paraguay",
    "normalizedName": "paraguay",
    "iso3": "PRY",
    "population": {
      "year": 2024,
      "value": 6929153
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 44458118397.4445
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.4816951610773
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 413971348.08491
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 29000
    }
  },
  "teta volivia": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "tg": {
    "name": "Togo",
    "normalizedName": "togo",
    "iso3": "TGO",
    "population": {
      "year": 2024,
      "value": 9515236
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10651180146.531
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.4297482322341
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 195347349.222552
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "th": {
    "name": "Thailand",
    "normalizedName": "thailand",
    "iso3": "THA",
    "population": {
      "year": 2024,
      "value": 71668011
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 526517658841.684
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.1359776535892
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5522411647.48004
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 455000
    }
  },
  "thai": {
    "name": "Thailand",
    "normalizedName": "thailand",
    "iso3": "THA",
    "population": {
      "year": 2024,
      "value": 71668011
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 526517658841.684
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.1359776535892
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5522411647.48004
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 455000
    }
  },
  "thailand": {
    "name": "Thailand",
    "normalizedName": "thailand",
    "iso3": "THA",
    "population": {
      "year": 2024,
      "value": 71668011
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 526517658841.684
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 32.1359776535892
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 5522411647.48004
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 455000
    }
  },
  "the abode of peace": {
    "name": "Brunei Darussalam",
    "normalizedName": "brunei darussalam",
    "iso3": "BRN",
    "population": {
      "year": 2024,
      "value": 462721
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 15340808592.48
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 61.6755225796828
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 558608208.955224
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 8000
    }
  },
  "the bermudas": {
    "name": "Bermuda",
    "normalizedName": "bermuda",
    "iso3": "BMU",
    "population": {
      "year": 2024,
      "value": 64636
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 9233600000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 4.63917441657433
    }
  },
  "the former yugoslav republic of macedonia": {
    "name": "North Macedonia",
    "normalizedName": "north macedonia",
    "iso3": "MKD",
    "population": {
      "year": 2024,
      "value": 1824359
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 16951682245.4202
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.0675864525462
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 353684979.985732
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "the islands of bermuda": {
    "name": "Bermuda",
    "normalizedName": "bermuda",
    "iso3": "BMU",
    "population": {
      "year": 2024,
      "value": 64636
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 9233600000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 4.63917441657433
    }
  },
  "the netherlands": {
    "name": "Netherlands",
    "normalizedName": "netherlands",
    "iso3": "NLD",
    "population": {
      "year": 2024,
      "value": 17993485
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1214927698572.66
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.5234908357454
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 23179211260.1708
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 41000
    }
  },
  "timor leste": {
    "name": "Timor-Leste",
    "normalizedName": "timor leste",
    "iso3": "TLS",
    "population": {
      "year": 2024,
      "value": 1400638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1865608515.41321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.8214186288296
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46400000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "timor lorosae": {
    "name": "Timor-Leste",
    "normalizedName": "timor leste",
    "iso3": "TLS",
    "population": {
      "year": 2024,
      "value": 1400638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1865608515.41321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.8214186288296
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46400000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "tj": {
    "name": "Tajikistan",
    "normalizedName": "tajikistan",
    "iso3": "TJK",
    "population": {
      "year": 2024,
      "value": 10590927
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14204575548.5536
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 33.6387708593471
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 246393473.020582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17000
    }
  },
  "tl": {
    "name": "Timor-Leste",
    "normalizedName": "timor leste",
    "iso3": "TLS",
    "population": {
      "year": 2024,
      "value": 1400638
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1865608515.41321
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 11.8214186288296
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 46400000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2000
    }
  },
  "tm": {
    "name": "Turkmenistan",
    "normalizedName": "turkmenistan",
    "iso3": "TKM",
    "population": {
      "year": 2024,
      "value": 7494498
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51387209872.2994
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.4826200082708
    },
    "militaryExpenditureUsd": {
      "year": 1999,
      "value": 111923076.923077
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 57000
    }
  },
  "tn": {
    "name": "Tunisia",
    "normalizedName": "tunisia",
    "iso3": "TUN",
    "population": {
      "year": 2024,
      "value": 12277109
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51332285656.5422
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.5572512872385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1313683263.15451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 48000
    }
  },
  "to": {
    "name": "Tonga",
    "normalizedName": "tonga",
    "iso3": "TON",
    "population": {
      "year": 2024,
      "value": 104175
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 591139749.44287
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 14.865250461644
    }
  },
  "tocikiston": {
    "name": "Tajikistan",
    "normalizedName": "tajikistan",
    "iso3": "TJK",
    "population": {
      "year": 2024,
      "value": 10590927
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 14204575548.5536
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 33.6387708593471
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 246393473.020582
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 17000
    }
  },
  "togo": {
    "name": "Togo",
    "normalizedName": "togo",
    "iso3": "TGO",
    "population": {
      "year": 2024,
      "value": 9515236
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10651180146.531
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.4297482322341
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 195347349.222552
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "togolese": {
    "name": "Togo",
    "normalizedName": "togo",
    "iso3": "TGO",
    "population": {
      "year": 2024,
      "value": 9515236
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10651180146.531
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.4297482322341
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 195347349.222552
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "togolese republic": {
    "name": "Togo",
    "normalizedName": "togo",
    "iso3": "TGO",
    "population": {
      "year": 2024,
      "value": 9515236
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 10651180146.531
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 20.4297482322341
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 195347349.222552
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 10000
    }
  },
  "tonga": {
    "name": "Tonga",
    "normalizedName": "tonga",
    "iso3": "TON",
    "population": {
      "year": 2024,
      "value": 104175
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 591139749.44287
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 14.865250461644
    }
  },
  "tr": {
    "name": "Turkiye",
    "normalizedName": "turkiye",
    "iso3": "TUR",
    "population": {
      "year": 2024,
      "value": 85518661
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1359123768774.12
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035682450148
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24978735534.6038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 512000
    }
  },
  "trinidad and tobago": {
    "name": "Trinidad and Tobago",
    "normalizedName": "trinidad and tobago",
    "iso3": "TTO",
    "population": {
      "year": 2024,
      "value": 1368333
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25633544529.4849
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.6437057869849
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 234544782.155796
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5000
    }
  },
  "tt": {
    "name": "Trinidad and Tobago",
    "normalizedName": "trinidad and tobago",
    "iso3": "TTO",
    "population": {
      "year": 2024,
      "value": 1368333
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25633544529.4849
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.6437057869849
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 234544782.155796
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 5000
    }
  },
  "tunisia": {
    "name": "Tunisia",
    "normalizedName": "tunisia",
    "iso3": "TUN",
    "population": {
      "year": 2024,
      "value": 12277109
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51332285656.5422
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.5572512872385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1313683263.15451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 48000
    }
  },
  "tunisian republic": {
    "name": "Tunisia",
    "normalizedName": "tunisia",
    "iso3": "TUN",
    "population": {
      "year": 2024,
      "value": 12277109
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51332285656.5422
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 22.5572512872385
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1313683263.15451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 48000
    }
  },
  "turkey": {
    "name": "Turkiye",
    "normalizedName": "turkiye",
    "iso3": "TUR",
    "population": {
      "year": 2024,
      "value": 85518661
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1359123768774.12
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035682450148
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24978735534.6038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 512000
    }
  },
  "turkiye": {
    "name": "Turkiye",
    "normalizedName": "turkiye",
    "iso3": "TUR",
    "population": {
      "year": 2024,
      "value": 85518661
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1359123768774.12
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035682450148
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24978735534.6038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 512000
    }
  },
  "turkiye cumhuriyeti": {
    "name": "Turkiye",
    "normalizedName": "turkiye",
    "iso3": "TUR",
    "population": {
      "year": 2024,
      "value": 85518661
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1359123768774.12
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.5035682450148
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 24978735534.6038
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 512000
    }
  },
  "turkmenistan": {
    "name": "Turkmenistan",
    "normalizedName": "turkmenistan",
    "iso3": "TKM",
    "population": {
      "year": 2024,
      "value": 7494498
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 51387209872.2994
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.4826200082708
    },
    "militaryExpenditureUsd": {
      "year": 1999,
      "value": 111923076.923077
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 57000
    }
  },
  "turks and caicos islands": {
    "name": "Turks and Caicos Islands",
    "normalizedName": "turks and caicos islands",
    "iso3": "TCA",
    "population": {
      "year": 2024,
      "value": 46535
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1745378000
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.33694592231597
    }
  },
  "tuvalu": {
    "name": "Tuvalu",
    "normalizedName": "tuvalu",
    "iso3": "TUV",
    "population": {
      "year": 2024,
      "value": 9646
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 62280311.5852172
    },
    "industryShareOfGdp": {
      "year": 2015,
      "value": 7.01551020408163
    }
  },
  "tv": {
    "name": "Tuvalu",
    "normalizedName": "tuvalu",
    "iso3": "TUV",
    "population": {
      "year": 2024,
      "value": 9646
    },
    "gdpCurrentUsd": {
      "year": 2023,
      "value": 62280311.5852172
    },
    "industryShareOfGdp": {
      "year": 2015,
      "value": 7.01551020408163
    }
  },
  "tz": {
    "name": "Tanzania",
    "normalizedName": "tanzania",
    "iso3": "TZA",
    "population": {
      "year": 2024,
      "value": 68560157
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 78844405385.2195
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.5715529790176
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 920849885.868755
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "ua": {
    "name": "Ukraine",
    "normalizedName": "ukraine",
    "iso3": "UKR",
    "population": {
      "year": 2024,
      "value": 37860221
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 190741262414.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.0250669209845
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64704990025.4782
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 298000
    }
  },
  "uae": {
    "name": "United Arab Emirates",
    "normalizedName": "united arab emirates",
    "iso3": "ARE",
    "population": {
      "year": 2024,
      "value": 10986400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 552324846834.581
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.3292859984628
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 22755071477.1954
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 63000
    }
  },
  "udzima wa komori": {
    "name": "Comoros",
    "normalizedName": "comoros",
    "iso3": "COM",
    "population": {
      "year": 2024,
      "value": 866628
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1440991455.45188
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.55716190941501
    }
  },
  "ug": {
    "name": "Uganda",
    "normalizedName": "uganda",
    "iso3": "UGA",
    "population": {
      "year": 2024,
      "value": 50015092
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53911907086.1525
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.8658125296098
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1116761828.70832
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 46000
    }
  },
  "uganda": {
    "name": "Uganda",
    "normalizedName": "uganda",
    "iso3": "UGA",
    "population": {
      "year": 2024,
      "value": 50015092
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 53911907086.1525
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.8658125296098
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1116761828.70832
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 46000
    }
  },
  "uk": {
    "name": "United Kingdom",
    "normalizedName": "united kingdom",
    "iso3": "GBR",
    "population": {
      "year": 2024,
      "value": 69226000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3686033044482.13
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.1246523065486
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 81763173069.6744
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 153000
    }
  },
  "ukraine": {
    "name": "Ukraine",
    "normalizedName": "ukraine",
    "iso3": "UKR",
    "population": {
      "year": 2024,
      "value": 37860221
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 190741262414.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.0250669209845
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64704990025.4782
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 298000
    }
  },
  "ukrayina": {
    "name": "Ukraine",
    "normalizedName": "ukraine",
    "iso3": "UKR",
    "population": {
      "year": 2024,
      "value": 37860221
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 190741262414.705
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 19.0250669209845
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 64704990025.4782
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 298000
    }
  },
  "umbuso weswatini": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "union des comores": {
    "name": "Comoros",
    "normalizedName": "comoros",
    "iso3": "COM",
    "population": {
      "year": 2024,
      "value": 866628
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1440991455.45188
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.55716190941501
    }
  },
  "union of the comoros": {
    "name": "Comoros",
    "normalizedName": "comoros",
    "iso3": "COM",
    "population": {
      "year": 2024,
      "value": 866628
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1440991455.45188
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 9.55716190941501
    }
  },
  "united arab emirates": {
    "name": "United Arab Emirates",
    "normalizedName": "united arab emirates",
    "iso3": "ARE",
    "population": {
      "year": 2024,
      "value": 10986400
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 552324846834.581
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 44.3292859984628
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 22755071477.1954
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 63000
    }
  },
  "united kingdom": {
    "name": "United Kingdom",
    "normalizedName": "united kingdom",
    "iso3": "GBR",
    "population": {
      "year": 2024,
      "value": 69226000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3686033044482.13
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.1246523065486
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 81763173069.6744
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 153000
    }
  },
  "united kingdom of great britain and northern ireland": {
    "name": "United Kingdom",
    "normalizedName": "united kingdom",
    "iso3": "GBR",
    "population": {
      "year": 2024,
      "value": 69226000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 3686033044482.13
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 17.1246523065486
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 81763173069.6744
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 153000
    }
  },
  "united mexican states": {
    "name": "Mexico",
    "normalizedName": "mexico",
    "iso3": "MEX",
    "population": {
      "year": 2024,
      "value": 130861007
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1856365616165.94
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.7777432689428
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 16726425452.0934
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 341000
    }
  },
  "united republic of tanzania": {
    "name": "Tanzania",
    "normalizedName": "tanzania",
    "iso3": "TZA",
    "population": {
      "year": 2024,
      "value": 68560157
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 78844405385.2195
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 28.5715529790176
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 920849885.868755
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 28000
    }
  },
  "united states": {
    "name": "United States",
    "normalizedName": "united states",
    "iso3": "USA",
    "population": {
      "year": 2024,
      "value": 340110988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 28750956130731.2
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 17.8846533610262
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 997309000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1395000
    }
  },
  "united states of america": {
    "name": "United States",
    "normalizedName": "united states",
    "iso3": "USA",
    "population": {
      "year": 2024,
      "value": 340110988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 28750956130731.2
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 17.8846533610262
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 997309000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1395000
    }
  },
  "united states virgin islands": {
    "name": "Virgin Islands (U.S.)",
    "normalizedName": "virgin islands u s",
    "iso3": "VIR",
    "population": {
      "year": 2024,
      "value": 104377
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 4672000000
    }
  },
  "uruguay": {
    "name": "Uruguay",
    "normalizedName": "uruguay",
    "iso3": "URY",
    "population": {
      "year": 2024,
      "value": 3386588
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 80961511073.5797
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7572573016825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1736764487.451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "us": {
    "name": "United States",
    "normalizedName": "united states",
    "iso3": "USA",
    "population": {
      "year": 2024,
      "value": 340110988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 28750956130731.2
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 17.8846533610262
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 997309000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1395000
    }
  },
  "usa": {
    "name": "United States",
    "normalizedName": "united states",
    "iso3": "USA",
    "population": {
      "year": 2024,
      "value": 340110988
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 28750956130731.2
    },
    "industryShareOfGdp": {
      "year": 2021,
      "value": 17.8846533610262
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 997309000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 1395000
    }
  },
  "uy": {
    "name": "Uruguay",
    "normalizedName": "uruguay",
    "iso3": "URY",
    "population": {
      "year": 2024,
      "value": 3386588
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 80961511073.5797
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.7572573016825
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 1736764487.451
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 22000
    }
  },
  "uz": {
    "name": "Uzbekistan",
    "normalizedName": "uzbekistan",
    "iso3": "UZB",
    "population": {
      "year": 2024,
      "value": 36361859
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 114965293466.611
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.8097631182563
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1440385072.20752
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 68000
    }
  },
  "uzbekistan": {
    "name": "Uzbekistan",
    "normalizedName": "uzbekistan",
    "iso3": "UZB",
    "population": {
      "year": 2024,
      "value": 36361859
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 114965293466.611
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.8097631182563
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 1440385072.20752
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 68000
    }
  },
  "vanuatu": {
    "name": "Vanuatu",
    "normalizedName": "vanuatu",
    "iso3": "VUT",
    "population": {
      "year": 2024,
      "value": 327777
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1117972034.22642
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 7.37210563507584
    }
  },
  "vc": {
    "name": "St. Vincent and the Grenadines",
    "normalizedName": "st vincent and the grenadines",
    "iso3": "VCT",
    "population": {
      "year": 2024,
      "value": 100616
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1157207407.40741
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 15.4209047323377
    }
  },
  "ve": {
    "name": "Venezuela, RB",
    "normalizedName": "venezuela rb",
    "iso3": "VEN",
    "population": {
      "year": 2024,
      "value": 28405543
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 119802963257.783
    },
    "industryShareOfGdp": {
      "year": 2011,
      "value": 48.6321324133785
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 343000
    }
  },
  "venezuela": {
    "name": "Venezuela, RB",
    "normalizedName": "venezuela rb",
    "iso3": "VEN",
    "population": {
      "year": 2024,
      "value": 28405543
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 119802963257.783
    },
    "industryShareOfGdp": {
      "year": 2011,
      "value": 48.6321324133785
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 343000
    }
  },
  "venezuela bolivarian republic of": {
    "name": "Venezuela, RB",
    "normalizedName": "venezuela rb",
    "iso3": "VEN",
    "population": {
      "year": 2024,
      "value": 28405543
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 119802963257.783
    },
    "industryShareOfGdp": {
      "year": 2011,
      "value": 48.6321324133785
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 343000
    }
  },
  "venezuela rb": {
    "name": "Venezuela, RB",
    "normalizedName": "venezuela rb",
    "iso3": "VEN",
    "population": {
      "year": 2024,
      "value": 28405543
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 119802963257.783
    },
    "industryShareOfGdp": {
      "year": 2011,
      "value": 48.6321324133785
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 0
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 343000
    }
  },
  "vg": {
    "name": "British Virgin Islands",
    "normalizedName": "british virgin islands",
    "iso3": "VGB",
    "population": {
      "year": 2024,
      "value": 39471
    }
  },
  "vi": {
    "name": "Virgin Islands (U.S.)",
    "normalizedName": "virgin islands u s",
    "iso3": "VIR",
    "population": {
      "year": 2024,
      "value": 104377
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 4672000000
    }
  },
  "viet nam": {
    "name": "Viet Nam",
    "normalizedName": "viet nam",
    "iso3": "VNM",
    "population": {
      "year": 2024,
      "value": 100987686
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 476388230307.175
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.6414652034249
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 5500000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 522000
    }
  },
  "vietnam": {
    "name": "Viet Nam",
    "normalizedName": "viet nam",
    "iso3": "VNM",
    "population": {
      "year": 2024,
      "value": 100987686
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 476388230307.175
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.6414652034249
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 5500000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 522000
    }
  },
  "virgin islands": {
    "name": "British Virgin Islands",
    "normalizedName": "british virgin islands",
    "iso3": "VGB",
    "population": {
      "year": 2024,
      "value": 39471
    }
  },
  "virgin islands british": {
    "name": "British Virgin Islands",
    "normalizedName": "british virgin islands",
    "iso3": "VGB",
    "population": {
      "year": 2024,
      "value": 39471
    }
  },
  "virgin islands of the united states": {
    "name": "Virgin Islands (U.S.)",
    "normalizedName": "virgin islands u s",
    "iso3": "VIR",
    "population": {
      "year": 2024,
      "value": 104377
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 4672000000
    }
  },
  "virgin islands u s": {
    "name": "Virgin Islands (U.S.)",
    "normalizedName": "virgin islands u s",
    "iso3": "VIR",
    "population": {
      "year": 2024,
      "value": 104377
    },
    "gdpCurrentUsd": {
      "year": 2022,
      "value": 4672000000
    }
  },
  "viti": {
    "name": "Fiji",
    "normalizedName": "fiji",
    "iso3": "FJI",
    "population": {
      "year": 2024,
      "value": 928784
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 5968125909.27126
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 16.4638965835642
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 77638335.6893706
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 4000
    }
  },
  "vn": {
    "name": "Viet Nam",
    "normalizedName": "viet nam",
    "iso3": "VNM",
    "population": {
      "year": 2024,
      "value": 100987686
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 476388230307.175
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 37.6414652034249
    },
    "militaryExpenditureUsd": {
      "year": 2018,
      "value": 5500000000
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 522000
    }
  },
  "vu": {
    "name": "Vanuatu",
    "normalizedName": "vanuatu",
    "iso3": "VUT",
    "population": {
      "year": 2024,
      "value": 327777
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1117972034.22642
    },
    "industryShareOfGdp": {
      "year": 2022,
      "value": 7.37210563507584
    }
  },
  "wai tu kubuli": {
    "name": "Dominica",
    "normalizedName": "dominica",
    "iso3": "DMA",
    "population": {
      "year": 2024,
      "value": 66205
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 688881481.481481
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 13.8759556554372
    }
  },
  "west bank and gaza": {
    "name": "West Bank and Gaza",
    "normalizedName": "west bank and gaza",
    "iso3": "PSE",
    "population": {
      "year": 2024,
      "value": 5289152
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 13711100000
    },
    "industryShareOfGdp": {
      "year": 2023,
      "value": 15.5805444898279
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 0
    }
  },
  "weswatini": {
    "name": "Eswatini",
    "normalizedName": "eswatini",
    "iso3": "SWZ",
    "population": {
      "year": 2024,
      "value": 1242822
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 4858885840.77236
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.7365662380883
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 79655264.6081486
    },
    "armedForcesPersonnel": {
      "year": 1999,
      "value": 3000
    }
  },
  "world": {
    "name": "World",
    "normalizedName": "world",
    "iso3": "WLD",
    "population": {
      "year": 2024,
      "value": 8141808945
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 110982661180013
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 25.6273911190008
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2651803473255.19
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 27406000
    }
  },
  "ws": {
    "name": "Samoa",
    "normalizedName": "samoa",
    "iso3": "WSM",
    "population": {
      "year": 2024,
      "value": 218019
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 1175749785.65113
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 10.5838860006744
    }
  },
  "wuliwya": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "wuliwya suyu": {
    "name": "Bolivia",
    "normalizedName": "bolivia",
    "iso3": "BOL",
    "population": {
      "year": 2024,
      "value": 12413315
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 54881327452.9667
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 31.2590732889611
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 655130126.365488
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 71000
    }
  },
  "ye": {
    "name": "Yemen, Rep.",
    "normalizedName": "yemen rep",
    "iso3": "YEM",
    "population": {
      "year": 2024,
      "value": 40583164
    },
    "gdpCurrentUsd": {
      "year": 2018,
      "value": 21606160663.0318
    },
    "industryShareOfGdp": {
      "year": 2018,
      "value": 25.4429978433173
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 1714830843.68747
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 40000
    }
  },
  "yemen": {
    "name": "Yemen, Rep.",
    "normalizedName": "yemen rep",
    "iso3": "YEM",
    "population": {
      "year": 2024,
      "value": 40583164
    },
    "gdpCurrentUsd": {
      "year": 2018,
      "value": 21606160663.0318
    },
    "industryShareOfGdp": {
      "year": 2018,
      "value": 25.4429978433173
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 1714830843.68747
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 40000
    }
  },
  "yemen rep": {
    "name": "Yemen, Rep.",
    "normalizedName": "yemen rep",
    "iso3": "YEM",
    "population": {
      "year": 2024,
      "value": 40583164
    },
    "gdpCurrentUsd": {
      "year": 2018,
      "value": 21606160663.0318
    },
    "industryShareOfGdp": {
      "year": 2018,
      "value": 25.4429978433173
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 1714830843.68747
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 40000
    }
  },
  "yemeni republic": {
    "name": "Yemen, Rep.",
    "normalizedName": "yemen rep",
    "iso3": "YEM",
    "population": {
      "year": 2024,
      "value": 40583164
    },
    "gdpCurrentUsd": {
      "year": 2018,
      "value": 21606160663.0318
    },
    "industryShareOfGdp": {
      "year": 2018,
      "value": 25.4429978433173
    },
    "militaryExpenditureUsd": {
      "year": 2014,
      "value": 1714830843.68747
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 40000
    }
  },
  "za": {
    "name": "South Africa",
    "normalizedName": "south africa",
    "iso3": "ZAF",
    "population": {
      "year": 2024,
      "value": 64007187
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 401144998373.585
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 24.3105308888817
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 2835956043.23652
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 89000
    }
  },
  "zambia": {
    "name": "Zambia",
    "normalizedName": "zambia",
    "iso3": "ZMB",
    "population": {
      "year": 2024,
      "value": 21314956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25303185342.2511
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.2465830565142
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 349668209.787907
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "zhongguo": {
    "name": "China",
    "normalizedName": "china",
    "iso3": "CHN",
    "population": {
      "year": 2024,
      "value": 1408975000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18743803170827.2
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4756594453045
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 313658330217.176
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2535000
    }
  },
  "zhonghua": {
    "name": "China",
    "normalizedName": "china",
    "iso3": "CHN",
    "population": {
      "year": 2024,
      "value": 1408975000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18743803170827.2
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4756594453045
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 313658330217.176
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2535000
    }
  },
  "zhonghua renmin gongheguo": {
    "name": "China",
    "normalizedName": "china",
    "iso3": "CHN",
    "population": {
      "year": 2024,
      "value": 1408975000
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 18743803170827.2
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 36.4756594453045
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 313658330217.176
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 2535000
    }
  },
  "zimbabwe": {
    "name": "Zimbabwe",
    "normalizedName": "zimbabwe",
    "iso3": "ZWE",
    "population": {
      "year": 2024,
      "value": 16634373
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 41539411516.4448
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.9926113141619
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 98394292.7162675
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 51000
    }
  },
  "zm": {
    "name": "Zambia",
    "normalizedName": "zambia",
    "iso3": "ZMB",
    "population": {
      "year": 2024,
      "value": 21314956
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 25303185342.2511
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 35.2465830565142
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 349668209.787907
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 16000
    }
  },
  "zw": {
    "name": "Zimbabwe",
    "normalizedName": "zimbabwe",
    "iso3": "ZWE",
    "population": {
      "year": 2024,
      "value": 16634373
    },
    "gdpCurrentUsd": {
      "year": 2024,
      "value": 41539411516.4448
    },
    "industryShareOfGdp": {
      "year": 2024,
      "value": 34.9926113141619
    },
    "militaryExpenditureUsd": {
      "year": 2024,
      "value": 98394292.7162675
    },
    "armedForcesPersonnel": {
      "year": 2020,
      "value": 51000
    }
  }
};

export const worldBankIso3ByNumericId: Record<string, string> = {
  "100": "BGR",
  "104": "MMR",
  "108": "BDI",
  "112": "BLR",
  "116": "KHM",
  "120": "CMR",
  "124": "CAN",
  "132": "CPV",
  "136": "CYM",
  "140": "CAF",
  "144": "LKA",
  "148": "TCD",
  "152": "CHL",
  "156": "CHN",
  "158": "TWN",
  "162": "CXR",
  "166": "CCK",
  "170": "COL",
  "174": "COM",
  "175": "MYT",
  "178": "COG",
  "180": "COD",
  "184": "COK",
  "188": "CRI",
  "191": "HRV",
  "192": "CUB",
  "196": "CYP",
  "203": "CZE",
  "204": "BEN",
  "208": "DNK",
  "212": "DMA",
  "214": "DOM",
  "218": "ECU",
  "222": "SLV",
  "226": "GNQ",
  "231": "ETH",
  "232": "ERI",
  "233": "EST",
  "234": "FRO",
  "238": "FLK",
  "239": "SGS",
  "242": "FJI",
  "246": "FIN",
  "248": "ALA",
  "250": "FRA",
  "254": "GUF",
  "258": "PYF",
  "260": "ATF",
  "262": "DJI",
  "266": "GAB",
  "268": "GEO",
  "270": "GMB",
  "275": "PSE",
  "276": "DEU",
  "288": "GHA",
  "292": "GIB",
  "296": "KIR",
  "300": "GRC",
  "304": "GRL",
  "308": "GRD",
  "312": "GLP",
  "316": "GUM",
  "320": "GTM",
  "324": "GIN",
  "328": "GUY",
  "332": "HTI",
  "334": "HMD",
  "336": "VAT",
  "340": "HND",
  "344": "HKG",
  "348": "HUN",
  "352": "ISL",
  "356": "IND",
  "360": "IDN",
  "364": "IRN",
  "368": "IRQ",
  "372": "IRL",
  "376": "ISR",
  "380": "ITA",
  "384": "CIV",
  "388": "JAM",
  "392": "JPN",
  "398": "KAZ",
  "400": "JOR",
  "404": "KEN",
  "408": "PRK",
  "410": "KOR",
  "414": "KWT",
  "417": "KGZ",
  "418": "LAO",
  "422": "LBN",
  "426": "LSO",
  "428": "LVA",
  "430": "LBR",
  "434": "LBY",
  "438": "LIE",
  "440": "LTU",
  "442": "LUX",
  "446": "MAC",
  "450": "MDG",
  "454": "MWI",
  "458": "MYS",
  "462": "MDV",
  "466": "MLI",
  "470": "MLT",
  "474": "MTQ",
  "478": "MRT",
  "480": "MUS",
  "484": "MEX",
  "492": "MCO",
  "496": "MNG",
  "498": "MDA",
  "499": "MNE",
  "500": "MSR",
  "504": "MAR",
  "508": "MOZ",
  "512": "OMN",
  "516": "NAM",
  "520": "NRU",
  "524": "NPL",
  "528": "NLD",
  "531": "CUW",
  "533": "ABW",
  "534": "SXM",
  "535": "BES",
  "540": "NCL",
  "548": "VUT",
  "554": "NZL",
  "558": "NIC",
  "562": "NER",
  "566": "NGA",
  "570": "NIU",
  "574": "NFK",
  "578": "NOR",
  "580": "MNP",
  "581": "UMI",
  "583": "FSM",
  "584": "MHL",
  "585": "PLW",
  "586": "PAK",
  "591": "PAN",
  "598": "PNG",
  "600": "PRY",
  "604": "PER",
  "608": "PHL",
  "612": "PCN",
  "616": "POL",
  "620": "PRT",
  "624": "GNB",
  "626": "TLS",
  "630": "PRI",
  "634": "QAT",
  "638": "REU",
  "642": "ROU",
  "643": "RUS",
  "646": "RWA",
  "652": "BLM",
  "654": "SHN",
  "659": "KNA",
  "660": "AIA",
  "662": "LCA",
  "663": "MAF",
  "666": "SPM",
  "670": "VCT",
  "674": "SMR",
  "678": "STP",
  "682": "SAU",
  "686": "SEN",
  "688": "SRB",
  "690": "SYC",
  "694": "SLE",
  "702": "SGP",
  "703": "SVK",
  "704": "VNM",
  "705": "SVN",
  "706": "SOM",
  "710": "ZAF",
  "716": "ZWE",
  "724": "ESP",
  "728": "SSD",
  "729": "SDN",
  "732": "ESH",
  "740": "SUR",
  "744": "SJM",
  "748": "SWZ",
  "752": "SWE",
  "756": "CHE",
  "760": "SYR",
  "762": "TJK",
  "764": "THA",
  "768": "TGO",
  "772": "TKL",
  "776": "TON",
  "780": "TTO",
  "784": "ARE",
  "788": "TUN",
  "792": "TUR",
  "795": "TKM",
  "796": "TCA",
  "798": "TUV",
  "800": "UGA",
  "804": "UKR",
  "807": "MKD",
  "818": "EGY",
  "826": "GBR",
  "831": "GGY",
  "832": "JEY",
  "833": "IMN",
  "834": "TZA",
  "840": "USA",
  "850": "VIR",
  "854": "BFA",
  "858": "URY",
  "860": "UZB",
  "862": "VEN",
  "876": "WLF",
  "882": "WSM",
  "887": "YEM",
  "894": "ZMB",
  "004": "AFG",
  "008": "ALB",
  "010": "ATA",
  "012": "DZA",
  "016": "ASM",
  "020": "AND",
  "024": "AGO",
  "028": "ATG",
  "031": "AZE",
  "032": "ARG",
  "036": "AUS",
  "040": "AUT",
  "044": "BHS",
  "048": "BHR",
  "050": "BGD",
  "051": "ARM",
  "052": "BRB",
  "056": "BEL",
  "060": "BMU",
  "064": "BTN",
  "068": "BOL",
  "070": "BIH",
  "072": "BWA",
  "074": "BVT",
  "076": "BRA",
  "084": "BLZ",
  "086": "IOT",
  "090": "SLB",
  "092": "VGB",
  "096": "BRN"
};
