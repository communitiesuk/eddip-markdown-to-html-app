export type DomainKey =
  | "Overall"
  | "Income"
  | "Employment"
  | "Education_Skills_Training"
  | "Health"
  | "Crime"
  | "Barriers_Housing_Services"
  | "Living_Environment"
  | "IDCACI"
  | "IDAOPI";

export type MetadataKey =
  | "LSOA_Code"
  | "LSOA_Name"
  | "MSOA_Code"
  | "MSOA_Name"
  | "LA_Code"
  | "LA_Name";

export type DataEntry = {
  [K in DomainKey]: string;
} & {
  [K in MetadataKey]: string;
};

export type IndividualLSOAData = DataEntry;

export type CombinedLSOAData = Record<string, DataEntry>;

export type MyData = {
  combinedLSOAData: CombinedLSOAData;
  individualLSOAData: IndividualLSOAData;
}

export interface DomainInfo {
  text: string;
  title: string;
  description: string;
}

export type Domains = Record<DomainKey, DomainInfo>;

export type PickDomains<K extends DomainKey> = Record<K, DomainInfo>;

export type IncomeDomains = PickDomains<"IDCACI" | "IDAOPI">;

export type IncomeDomain = keyof IncomeDomains;

export type MainDomains = PickDomains<"Income"
| "Employment"
| "Education_Skills_Training"
| "Health"
| "Crime"
| "Barriers_Housing_Services"
| "Living_Environment">;

export type MainDomain = keyof MainDomains;
