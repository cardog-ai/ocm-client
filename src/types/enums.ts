/**
 * Standard connection type IDs from Open Charge Map
 *
 * These values correspond to the ConnectionType reference data.
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs#L89
 * @see https://openchargemap.org/site/develop/api - GET /v4/referencedata
 */
export enum StandardConnectionTypes {
  /** Unknown or unspecified connector */
  Unknown = 0,
  /** SAE J1772 - Standard North American Level 1/2 connector */
  J1772 = 1,
  /** CHAdeMO - Japanese DC fast charging standard */
  CHAdeMO = 2,
  /** IEC 62196-2 Type 2 - European AC connector (Mennekes) */
  Type2Mennekes = 25,
  /** Type 2 socket outlet */
  Type2Outlet = 28,
  /** SAE J1772 Combo (CCS1) - North American DC fast charging */
  CCSCombo1 = 32,
  /** IEC 62196-3 Combo (CCS2) - European DC fast charging */
  CCSCombo2 = 33,
  /** Tesla proprietary connector (Roadster) */
  Tesla = 27,
  /** Tesla Supercharger connector */
  TeslaSupercharger = 30,
  /** NACS (North American Charging Standard) - Tesla's connector adopted as SAE J3400 */
  NACS = 36,
  /** Alias for CCSCombo1 */
  Type1CCS = 32,
  /** Alias for CCSCombo2 */
  Type2CCS = 33,
}

/**
 * Standard status type IDs indicating operational state
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs#L71
 */
export enum StandardStatusTypes {
  /** Status unknown or not specified */
  Unknown = 0,
  /** Station is operational and available for use */
  CurrentlyAvailable = 50,
  /** Alias for CurrentlyAvailable */
  Operational = 50,
  /** Station is not operational */
  NotOperational = 100,
  /** Station is planned for future installation */
  PlannedForFuture = 150,
  /** Station is temporarily unavailable (maintenance, etc.) */
  TemporarilyUnavailable = 75,
  /** Station has been removed/decommissioned */
  Removed = 200,
}

/**
 * Standard usage type IDs indicating access restrictions
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs#L80
 */
export enum StandardUsageTypes {
  /** Usage type unknown */
  Unknown = 0,
  /** Public access - no restrictions */
  Public = 1,
  /** Public access but membership/account required */
  PublicMembershipRequired = 4,
  /** Public access with payment at location */
  PublicPayAtLocation = 5,
  /** Public access but notice/call ahead required */
  PublicNoticeRequired = 7,
  /** Private - restricted access */
  Private = 2,
  /** Private - for staff and visitors only */
  PrivateForStaffAndVisitors = 6,
  /** Private residential */
  PrivateResidential = 3,
}

/**
 * Standard current types for charging connections
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs#L62
 */
export enum StandardCurrentTypes {
  /** Current type unknown */
  Unknown = 0,
  /** AC single phase */
  AC_SinglePhase = 10,
  /** AC three phase */
  AC_ThreePhase = 20,
  /** DC (Direct Current) */
  DC = 30,
}

/**
 * Charging level IDs (ChargerType in OCM)
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs#L53
 */
export enum ChargingLevels {
  /** Level 1 - Standard household outlet (slow) */
  Level1 = 1,
  /** Level 2 - Dedicated EVSE (medium speed) */
  Level2 = 2,
  /** Level 3 - DC Fast Charging (rapid) */
  Level3_DCFastCharging = 3,
}

/**
 * Submission status types for POI data quality
 *
 * @see https://github.com/openchargemap/ocm-system/blob/master/API/OCM.Net/OCM.API.Model/Base/CoreReferenceData.cs#L98
 */
export enum StandardSubmissionStatusTypes {
  /** Submitted and pending review */
  Submitted_UnderReview = 1,
  /** Imported from external source, unverified */
  Imported_UnverifiedOrLowQuality = 100,
  /** Imported and published */
  Imported_Published = 200,
  /** User submitted and published */
  Submitted_Published = 1000,
}
