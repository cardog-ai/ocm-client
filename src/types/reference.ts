/**
 * Reference data types from Open Charge Map
 *
 * These are lookup tables that should be cached locally as they rarely change.
 * Fetch via GET /v4/referencedata
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs
 */

/**
 * Country reference data
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs#L17
 */
export interface Country {
  ID: number;
  Title: string;
  /** ISO 3166-1 alpha-2 country code (e.g., "US", "GB", "CA") */
  ISOCode: string;
  /** Continent code (e.g., "NA", "EU", "AS") */
  ContinentCode?: string;
}

/**
 * Connection/plug type reference data
 *
 * Describes the physical connector type (J1772, CCS, CHAdeMO, etc.)
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/ConnectionType.cs
 */
export interface ConnectionType {
  ID: number;
  /** Display name (e.g., "CCS (Type 1)", "CHAdeMO") */
  Title: string;
  /** Official/formal name if different from Title */
  FormalName?: string;
  /** Whether this connector type is no longer in production */
  IsDiscontinued?: boolean;
  /** Whether this connector type is obsolete */
  IsObsolete?: boolean;
}

/**
 * Current type reference data (AC Single Phase, AC Three Phase, DC)
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CurrentType.cs
 */
export interface CurrentType {
  ID: number;
  Title: string;
  Description?: string;
}

/**
 * Charger type / charging level reference data
 *
 * Indicates the charging speed category (Level 1, 2, 3)
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/ChargerType.cs
 */
export interface ChargerType {
  ID: number;
  Title: string;
  Comments?: string;
  /** Whether this charger type supports fast charging (typically Level 3/DC) */
  IsFastChargeCapable?: boolean;
}

/**
 * Status type reference data
 *
 * Indicates operational status (Operational, Not Operational, Planned, etc.)
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/StatusType.cs
 */
export interface StatusType {
  ID: number;
  Title: string;
  /** Whether this status indicates the station is operational */
  IsOperational?: boolean;
  /** Whether users can select this status when submitting */
  IsUserSelectable?: boolean;
}

/**
 * Usage type reference data
 *
 * Indicates access restrictions (Public, Private, Membership Required, etc.)
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/UsageType.cs
 */
export interface UsageType {
  ID: number;
  Title: string;
  /** Whether payment is required at the location */
  IsPayAtLocation?: boolean;
  /** Whether membership/account is required */
  IsMembershipRequired?: boolean;
  /** Whether an access key/card is required */
  IsAccessKeyRequired?: boolean;
}

/**
 * Charging network operator information
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/OperatorInfo.cs
 */
export interface OperatorInfo {
  ID: number;
  /** Operator/network name (e.g., "ChargePoint", "Electrify America") */
  Title: string;
  WebsiteURL?: string;
  Comments?: string;
  PhonePrimaryContact?: string;
  PhoneSecondaryContact?: string;
  /** Whether this is a private individual rather than a company */
  IsPrivateIndividual?: boolean;
  AddressInfo?: AddressInfo;
  BookingURL?: string;
  ContactEmail?: string;
  FaultReportEmail?: string;
  /** Whether edits to this operator's stations are restricted */
  IsRestrictedEdit?: boolean;
}

/**
 * Data provider information
 *
 * Indicates the source of the POI data (government registry, network API, user submission, etc.)
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/DataProvider.cs
 */
export interface DataProviderInfo {
  ID: number;
  Title: string;
  WebsiteURL?: string;
  Comments?: string;
  DataProviderStatusType?: DataProviderStatusType;
  /** Whether edits to this provider's data are restricted */
  IsRestrictedEdit?: boolean;
  /** Whether data is under an open data license */
  IsOpenDataLicensed?: boolean;
  /** Whether this is an approved import source */
  IsApprovedImport?: boolean;
  License?: string;
  DateLastImported?: string;
}

/**
 * Data provider status
 */
export interface DataProviderStatusType {
  ID: number;
  Title: string;
  IsProviderEnabled?: boolean;
}

/**
 * Submission status type
 *
 * Indicates the review/quality status of POI data
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/SubmissionStatusType.cs
 */
export interface SubmissionStatusType {
  ID: number;
  Title: string;
  /** Whether this status means the POI is publicly visible */
  IsLive?: boolean;
}

/**
 * Address/location information
 *
 * Used for both POI locations and operator addresses.
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/AddressInfo.cs
 */
export interface AddressInfo {
  ID?: number;
  /** Location name/title */
  Title?: string;
  AddressLine1?: string;
  AddressLine2?: string;
  Town?: string;
  StateOrProvince?: string;
  Postcode?: string;
  Country?: Country;
  CountryID?: number;
  /** WGS84 latitude (-90 to 90) */
  Latitude: number;
  /** WGS84 longitude (-180 to 180) */
  Longitude: number;
  ContactTelephone1?: string;
  ContactTelephone2?: string;
  ContactEmail?: string;
  /** Access instructions, hours, restrictions */
  AccessComments?: string;
  /** Related URL (location website, etc.) */
  RelatedURL?: string;
  /** Distance from search point (only in search results) */
  Distance?: number;
  /** Distance unit: 1 = km, 2 = miles */
  DistanceUnit?: number;
}

/**
 * Complete reference data response from GET /v4/referencedata
 *
 * Contains all lookup tables. Should be cached locally and refreshed periodically.
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs#L107
 */
export interface CoreReferenceData {
  ChargerTypes: ChargerType[];
  ConnectionTypes: ConnectionType[];
  CurrentTypes: CurrentType[];
  Countries: Country[];
  DataProviders: DataProviderInfo[];
  Operators: OperatorInfo[];
  StatusTypes: StatusType[];
  UsageTypes: UsageType[];
  SubmissionStatusTypes: SubmissionStatusType[];
  UserCommentTypes?: UserCommentType[];
  CheckinStatusTypes?: CheckinStatusType[];
}

/**
 * User comment type reference data
 */
export interface UserCommentType {
  ID: number;
  Title: string;
}

/**
 * Check-in status type reference data
 */
export interface CheckinStatusType {
  ID: number;
  Title: string;
  /** Whether this is a positive check-in (successful charge) */
  IsPositive?: boolean;
  /** Whether this was an automated check-in */
  IsAutomatedCheckin?: boolean;
}
