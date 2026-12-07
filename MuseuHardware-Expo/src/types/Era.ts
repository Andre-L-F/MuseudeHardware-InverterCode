import type { ImageSourcePropType } from 'react-native';

export interface ExhibitImageCredit {
  creator: string;
  sourceName: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
}

export interface ExhibitHistoricalSource {
  label: string;
  url: string;
}

export interface Exhibit {
  name: string;
  year: string;
  category: string;
  description: string;
  facts: string[];
  image: ImageSourcePropType;
  imageAlt: string;
  imageCredit: ExhibitImageCredit;
  historicalSources?: ExhibitHistoricalSource[];
}

export interface Era {
  id: string;
  title: string;
  shortTitle: string;
  period: string;
  periodRange: string;
  tagline: string;
  description: string;
  accent: string;
  exhibit: Exhibit;
}
