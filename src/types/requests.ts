/**
 * Request and response types for OCM API endpoints
 */

export type DistanceUnit = "km" | "miles";
export type OutputFormat = "json" | "xml" | "kml" | "geojson";
export type SortOrder = "distance" | "id" | "relevance";

/**
 * Parameters for POI search endpoint (GET /v4/poi)
 */
export interface POISearchParams {
  // Location-based search
  latitude?: number;
  longitude?: number;
  distance?: number;
  distanceunit?: DistanceUnit;

  // Bounding box search (alternative to lat/lng)
  boundingbox?: string; // Format: "(minlat,minlng,maxlat,maxlng)"

  // Route-based search
  polyline?: string; // Encoded polyline

  // Filter by IDs
  chargepointid?: number | number[];
  countryid?: number | number[];
  countrycode?: string;
  operatorid?: number | number[];
  connectiontypeid?: number | number[];
  statustypeid?: number | number[];
  usagetypeid?: number | number[];
  levelid?: number | number[];
  dataproviderid?: number | number[];
  submissionstatustypeid?: number | number[];

  // Power filter
  minpowerkw?: number;

  // Pagination & limits
  maxresults?: number;

  // Data freshness
  modifiedsince?: string | Date;

  // Response format
  output?: OutputFormat;
  compact?: boolean;
  verbose?: boolean;
  camelcase?: boolean;
  includecomments?: boolean;

  // Client info
  client?: string;
}

/**
 * Parameters for authentication endpoint
 */
export interface AuthenticateParams {
  EmailAddress: string;
  Password: string;
}

/**
 * Response from authentication endpoint
 */
export interface AuthenticateResponse {
  ID: number;
  CurrentSessionToken: string;
  APIKey?: string;
  Username?: string;
  EmailAddress?: string;
  Profile?: {
    ID: number;
    Username?: string;
    ProfileImageURL?: string;
    ReputationPoints?: number;
  };
}

/**
 * Parameters for submitting a new POI
 */
export interface SubmitPOIParams {
  // Required
  AddressInfo: {
    Title?: string;
    AddressLine1?: string;
    Town?: string;
    StateOrProvince?: string;
    Postcode?: string;
    CountryID: number;
    Latitude: number;
    Longitude: number;
    ContactTelephone1?: string;
    ContactEmail?: string;
    AccessComments?: string;
    RelatedURL?: string;
  };

  // Optional
  Connections?: Array<{
    ConnectionTypeID: number;
    StatusTypeID?: number;
    LevelID?: number;
    Amps?: number;
    Voltage?: number;
    PowerKW?: number;
    CurrentTypeID?: number;
    Quantity?: number;
    Comments?: string;
  }>;

  NumberOfPoints?: number;
  OperatorID?: number;
  UsageTypeID?: number;
  StatusTypeID?: number;
  GeneralComments?: string;
  UsageCost?: string;
  DataProvidersReference?: string;
}

/**
 * Parameters for submitting a comment
 */
export interface SubmitCommentParams {
  ChargePointID: number;
  CommentTypeID?: number;
  Comment?: string;
  Rating?: number;
  CheckinStatusTypeID?: number;
  UserName?: string;
}

/**
 * API error response
 */
export interface APIError {
  status: number;
  message: string;
  code?: string;
}

/**
 * GeoJSON Feature representation of a POI
 */
export interface POIGeoJSONFeature {
  type: "Feature";
  geometry: {
    type: "Point";
    coordinates: [number, number]; // [lng, lat]
  };
  properties: {
    ID: number;
    Name?: string;
    AddressLine1?: string;
    Town?: string;
    StateOrProvince?: string;
    Postcode?: string;
    Country?: string;
    Operator?: string;
    UsageCost?: string;
    NumberOfPoints?: number;
    StatusType?: string;
    UsageType?: string;
    Connections?: string;
    [key: string]: unknown;
  };
}

export interface POIGeoJSONCollection {
  type: "FeatureCollection";
  features: POIGeoJSONFeature[];
}
