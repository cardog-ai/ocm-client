import type {
  AddressInfo,
  ConnectionType,
  CurrentType,
  ChargerType,
  StatusType,
  UsageType,
  OperatorInfo,
  DataProviderInfo,
  SubmissionStatusType,
} from "./reference";

/**
 * Connection/plug information for a charging station
 *
 * Represents a single charging connector at a POI, including its type,
 * power output, and availability status.
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/ConnectionInfo.cs
 */
export interface ConnectionInfo {
  ID?: number;

  /** Reference to ConnectionType.ID */
  ConnectionTypeID?: number;
  /** Expanded ConnectionType object (when verbose=true) */
  ConnectionType?: ConnectionType;

  /** Reference to StatusType.ID */
  StatusTypeID?: number;
  /** Expanded StatusType object */
  StatusType?: StatusType;

  /** Reference to ChargerType.ID (charging level) */
  LevelID?: number;
  /** Expanded ChargerType object */
  Level?: ChargerType;

  /** Maximum amperage */
  Amps?: number;
  /** Voltage */
  Voltage?: number;
  /** Power output in kilowatts */
  PowerKW?: number;

  /** Reference to CurrentType.ID (AC/DC) */
  CurrentTypeID?: number;
  /** Expanded CurrentType object */
  CurrentType?: CurrentType;

  /** Number of connectors of this type at this station */
  Quantity?: number;
  /** Additional notes about this connection */
  Comments?: string;
}

/**
 * User comment/check-in on a POI
 *
 * Represents user-submitted feedback including ratings, comments, and check-ins.
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/UserComment.cs
 */
export interface UserComment {
  ID: number;
  ChargePointID: number;
  CommentTypeID?: number;
  CommentType?: { ID: number; Title: string };
  UserName?: string;
  Comment?: string;
  /** Rating from 1-5 */
  Rating?: number;
  RelatedURL?: string;
  DateCreated: string;
  User?: {
    ID: number;
    Username?: string;
    ProfileImageURL?: string;
  };
  /** Reference to CheckinStatusType.ID */
  CheckinStatusTypeID?: number;
  CheckinStatusType?: { ID: number; Title: string; IsPositive?: boolean };
  /** Whether an editor has reviewed this comment */
  IsActionedByEditor?: boolean;
}

/**
 * Media item attached to a POI
 *
 * Photos or videos uploaded for a charging station.
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/MediaItem.cs
 */
export interface MediaItem {
  ID: number;
  ChargePointID: number;
  /** Full URL to the media item */
  ItemURL: string;
  /** URL to thumbnail version */
  ItemThumbnailURL?: string;
  Comment?: string;
  IsEnabled?: boolean;
  IsVideo?: boolean;
  IsFeaturedItem?: boolean;
  IsExternalResource?: boolean;
  User?: {
    ID: number;
    Username?: string;
  };
  DateCreated?: string;
}

/**
 * Equipment information for a POI
 */
export interface EquipmentInfo {
  ID?: number;
  SupplyType?: { ID: number; Title: string };
  SupplyTypeID?: number;
  GroundingType?: { ID: number; Title: string };
  GroundingTypeID?: number;
  Comments?: string;
}

/**
 * Main POI (Point of Interest) / ChargePoint entity
 *
 * This is the core entity returned by the GET /v4/poi endpoint.
 * Represents a single charging location which may have multiple connections.
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/ChargePoint.cs
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Extended/ChargePoint.cs
 */
export interface ChargePoint {
  /** Unique identifier for this POI */
  ID: number;
  /** UUID for this POI */
  UUID?: string;

  // ─────────────────────────────────────────────────────────────────
  // Location
  // ─────────────────────────────────────────────────────────────────

  /**
   * Address and geographic coordinates
   * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/AddressInfo.cs
   */
  AddressInfo: AddressInfo;

  // ─────────────────────────────────────────────────────────────────
  // Charging Equipment
  // ─────────────────────────────────────────────────────────────────

  /**
   * List of charging connections/plugs at this location
   * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/ConnectionInfo.cs
   */
  Connections?: ConnectionInfo[];

  /** Total number of charging points/bays at this location */
  NumberOfPoints?: number;

  // ─────────────────────────────────────────────────────────────────
  // General Information
  // ─────────────────────────────────────────────────────────────────

  /** General comments about this location */
  GeneralComments?: string;

  /** Cost/pricing information (free-form text) */
  UsageCost?: string;

  // ─────────────────────────────────────────────────────────────────
  // Operator / Network
  // ─────────────────────────────────────────────────────────────────

  /** Reference to OperatorInfo.ID */
  OperatorID?: number;
  /**
   * Expanded operator information
   * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/OperatorInfo.cs
   */
  OperatorInfo?: OperatorInfo;

  // ─────────────────────────────────────────────────────────────────
  // Access / Usage
  // ─────────────────────────────────────────────────────────────────

  /** Reference to UsageType.ID */
  UsageTypeID?: number;
  /**
   * Expanded usage type (Public, Private, etc.)
   * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/UsageType.cs
   */
  UsageType?: UsageType;

  // ─────────────────────────────────────────────────────────────────
  // Status
  // ─────────────────────────────────────────────────────────────────

  /** Reference to StatusType.ID */
  StatusTypeID?: number;
  /**
   * Expanded status type (Operational, Not Operational, etc.)
   * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/StatusType.cs
   */
  StatusType?: StatusType;

  // ─────────────────────────────────────────────────────────────────
  // Data Source
  // ─────────────────────────────────────────────────────────────────

  /** Reference to DataProvider.ID */
  DataProviderID?: number;
  /**
   * Data source information
   * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/DataProvider.cs
   */
  DataProvider?: DataProviderInfo;
  /** External reference ID from the data provider */
  DataProvidersReference?: string;

  // ─────────────────────────────────────────────────────────────────
  // Submission / Quality
  // ─────────────────────────────────────────────────────────────────

  /** Reference to SubmissionStatusType.ID */
  SubmissionStatusTypeID?: number;
  /** Submission/review status */
  SubmissionStatus?: SubmissionStatusType;

  // ─────────────────────────────────────────────────────────────────
  // User Contributions
  // ─────────────────────────────────────────────────────────────────

  /** User comments and check-ins (when includecomments=true) */
  UserComments?: UserComment[];
  /** Photos and videos */
  MediaItems?: MediaItem[];

  // ─────────────────────────────────────────────────────────────────
  // Equipment Details
  // ─────────────────────────────────────────────────────────────────

  Equipment?: EquipmentInfo;

  // ─────────────────────────────────────────────────────────────────
  // Timestamps
  // ─────────────────────────────────────────────────────────────────

  /** When this POI was first added to OCM */
  DateCreated?: string;
  /** When this POI was last confirmed accurate */
  DateLastConfirmed?: string;
  /** When the status was last updated */
  DateLastStatusUpdate?: string;
  /** When this POI was last verified by a user */
  DateLastVerified?: string;
  /** Planned opening date (for PlannedForFuture status) */
  DatePlanned?: string;

  // ─────────────────────────────────────────────────────────────────
  // Metadata
  // ─────────────────────────────────────────────────────────────────

  /** Custom metadata key-value pairs */
  MetadataValues?: MetadataValue[];

  // ─────────────────────────────────────────────────────────────────
  // Computed / Search Fields
  // ─────────────────────────────────────────────────────────────────

  /** Whether this POI was recently verified */
  IsRecentlyVerified?: boolean;
  /** Similarity score when detecting duplicates */
  PercentageSimilarity?: number;
}

/**
 * Metadata key-value pair
 */
export interface MetadataValue {
  ID: number;
  MetadataFieldID: number;
  MetadataFieldOptionID?: number;
  ItemValue?: string;
}

/**
 * Alias for ChargePoint
 *
 * OCM uses "POI" (Point of Interest) terminology in the API.
 */
export type POI = ChargePoint;

/**
 * Search result with distance information
 *
 * When searching by location, AddressInfo includes Distance and DistanceUnit.
 */
export interface POISearchResult extends ChargePoint {
  AddressInfo: AddressInfo & {
    /** Distance from search coordinates */
    Distance?: number;
    /** Distance unit: 1 = km, 2 = miles */
    DistanceUnit?: number;
  };
}
