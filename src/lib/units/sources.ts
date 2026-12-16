export const sources = {
  "si-brochure": {
    title: "BIPM SI Brochure, 9th edition",
    href: "https://www.bipm.org/en/publications/si-brochure",
  },
  "nist-sp811": {
    title: "NIST Special Publication 811",
    href: "https://www.nist.gov/pml/special-publication-811",
  },
  "nist-sp1038": {
    title: "NIST SP 1038, Conversion Factors for General Use",
    href: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication1038.pdf",
  },
  "iau-2012-b2": {
    title: "IAU 2012 Resolution B2 (astronomical unit)",
    href: "https://www.iau.org/static/resolutions/IAU2012_English.pdf",
  },
  "iau-2015-b2": {
    title: "IAU 2015 Resolution B2 (parsec)",
    href: "https://www.iau.org/static/resolutions/IAU2015_English.pdf",
  },
  "iec-80000-13": {
    title: "IEC 80000-13 (binary prefixes)",
    href: "https://www.iec.ch/prefixes-binary-multiples",
  },
  "uk-wma-1985": {
    title: "UK Weights and Measures Act 1985 (imperial gallon = 4.54609 L)",
    href: "https://www.legislation.gov.uk/ukpga/1985/72",
  },
  "cfr-101-9": {
    title: "21 CFR 101.9 (US legal cup = 240 mL)",
    href: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-A/section-101.9",
  },
  "tn-survey": {
    title: "Tamil Nadu Survey and Settlement conversion table (1 ground = 5.5 cent)",
    href: "https://tnlandsurvey.tn.gov.in/index.php/conversion",
  },
} as const;

export type SourceId = keyof typeof sources;
