import type {
  POISearchParams,
  AuthenticateParams,
  AuthenticateResponse,
  SubmitPOIParams,
  SubmitCommentParams,
  POIGeoJSONCollection,
} from "./types/requests";
import type { ChargePoint, CoreReferenceData } from "./types";

const DEFAULT_BASE_URL = "https://api.openchargemap.io";
const DEFAULT_VERSION = "v4";

export interface OCMClientOptions {
  /**
   * API key for authentication (required)
   * Get one at https://openchargemap.org
   */
  apiKey: string;

  /**
   * Base URL for the API
   * @default "https://api.openchargemap.io"
   */
  baseUrl?: string;

  /**
   * API version
   * @default "v4"
   */
  version?: string;

  /**
   * Custom fetch implementation (useful for testing or server-side usage)
   */
  fetch?: typeof fetch;

  /**
   * Default timeout in milliseconds
   * @default 30000
   */
  timeout?: number;

  /**
   * User session token for authenticated requests
   */
  sessionToken?: string;
}

export class OCMClient {
  private apiKey: string;
  private baseUrl: string;
  private version: string;
  private fetchFn: typeof fetch;
  private timeout: number;
  private sessionToken?: string;

  constructor(options: OCMClientOptions) {
    if (!options.apiKey) {
      throw new Error("API key is required");
    }

    this.apiKey = options.apiKey;
    this.baseUrl = options.baseUrl ?? DEFAULT_BASE_URL;
    this.version = options.version ?? DEFAULT_VERSION;
    this.fetchFn = options.fetch ?? fetch.bind(globalThis);
    this.timeout = options.timeout ?? 30000;
    this.sessionToken = options.sessionToken;
  }

  /**
   * Build URL with query parameters
   */
  private buildUrl(
    endpoint: string,
    params?: Record<string, unknown>
  ): string {
    const url = new URL(`/${this.version}${endpoint}`, this.baseUrl);

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null) continue;

        if (Array.isArray(value)) {
          url.searchParams.set(key, value.join(","));
        } else if (value instanceof Date) {
          url.searchParams.set(key, value.toISOString());
        } else {
          url.searchParams.set(key, String(value));
        }
      }
    }

    return url.toString();
  }

  /**
   * Make a request with proper headers and error handling
   */
  private async request<T>(
    endpoint: string,
    options: {
      method?: "GET" | "POST" | "PUT" | "DELETE";
      params?: Record<string, unknown>;
      body?: unknown;
    } = {}
  ): Promise<T> {
    const { method = "GET", params, body } = options;
    const url = this.buildUrl(endpoint, params);

    const headers: Record<string, string> = {
      "X-API-Key": this.apiKey,
      "Content-Type": "application/json",
    };

    if (this.sessionToken) {
      headers["Authorization"] = `Bearer ${this.sessionToken}`;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await this.fetchFn(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new OCMAPIError(response.status, errorText);
      }

      return response.json() as Promise<T>;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  // ============================================
  // POI (Point of Interest) Methods
  // ============================================

  /**
   * Search for charging stations
   *
   * @example
   * ```ts
   * // Nearby search
   * const stations = await client.searchPOI({
   *   latitude: 37.7749,
   *   longitude: -122.4194,
   *   distance: 10,
   *   distanceunit: "km"
   * });
   *
   * // Fast chargers only
   * const fastChargers = await client.searchPOI({
   *   latitude: 37.7749,
   *   longitude: -122.4194,
   *   connectiontypeid: [32, 33], // CCS Combo
   *   minpowerkw: 50
   * });
   * ```
   */
  async searchPOI(params: POISearchParams = {}): Promise<ChargePoint[]> {
    return this.request<ChargePoint[]>("/poi", {
      params: params as Record<string, unknown>,
    });
  }

  /**
   * Get a specific POI by ID
   */
  async getPOI(id: number, verbose = true): Promise<ChargePoint | null> {
    const results = await this.request<ChargePoint[]>("/poi", {
      params: { chargepointid: id, verbose },
    });
    return results[0] ?? null;
  }

  /**
   * Search POIs and return GeoJSON format
   */
  async searchPOIGeoJSON(
    params: Omit<POISearchParams, "output">
  ): Promise<POIGeoJSONCollection> {
    return this.request<POIGeoJSONCollection>("/poi", {
      params: { ...params, output: "geojson" } as Record<string, unknown>,
    });
  }

  /**
   * Get POIs modified since a specific date
   * Useful for syncing/caching
   */
  async getPOIUpdates(
    since: Date,
    params: Omit<POISearchParams, "modifiedsince"> = {}
  ): Promise<ChargePoint[]> {
    return this.searchPOI({ ...params, modifiedsince: since });
  }

  // ============================================
  // Reference Data Methods
  // ============================================

  /**
   * Get all reference data (lookup tables)
   * Results should be cached locally
   *
   * @example
   * ```ts
   * const refData = await client.getReferenceData();
   * console.log(refData.ConnectionTypes);
   * console.log(refData.StatusTypes);
   * ```
   */
  async getReferenceData(): Promise<CoreReferenceData> {
    return this.request<CoreReferenceData>("/referencedata");
  }

  // ============================================
  // Authentication Methods
  // ============================================

  /**
   * Authenticate user and get session token
   * Store the sessionToken for subsequent authenticated requests
   */
  async authenticate(
    credentials: AuthenticateParams
  ): Promise<AuthenticateResponse> {
    const response = await this.request<AuthenticateResponse>(
      "/profile/authenticate",
      {
        method: "POST",
        body: credentials,
      }
    );

    // Store session token for future requests
    if (response.CurrentSessionToken) {
      this.sessionToken = response.CurrentSessionToken;
    }

    return response;
  }

  /**
   * Set session token for authenticated requests
   */
  setSessionToken(token: string): void {
    this.sessionToken = token;
  }

  /**
   * Clear session token
   */
  clearSession(): void {
    this.sessionToken = undefined;
  }

  // ============================================
  // Submission Methods (Require Authentication)
  // ============================================

  /**
   * Submit a new POI
   * Requires authentication
   */
  async submitPOI(poi: SubmitPOIParams): Promise<{ ID: number }> {
    if (!this.sessionToken) {
      throw new Error("Authentication required. Call authenticate() first.");
    }
    return this.request<{ ID: number }>("/system/poi", {
      method: "POST",
      body: poi,
    });
  }

  /**
   * Submit a comment/check-in on a POI
   * Requires authentication
   */
  async submitComment(
    comment: SubmitCommentParams
  ): Promise<{ ID: number }> {
    if (!this.sessionToken) {
      throw new Error("Authentication required. Call authenticate() first.");
    }
    return this.request<{ ID: number }>("/system/comment", {
      method: "POST",
      body: comment,
    });
  }
}

/**
 * Custom error class for OCM API errors
 */
export class OCMAPIError extends Error {
  public status: number;
  public code?: string;

  constructor(status: number, message: string) {
    super(message);
    this.name = "OCMAPIError";
    this.status = status;

    // Parse common error codes
    if (message.includes("REJECTED_APIKEY_MISSING")) {
      this.code = "APIKEY_MISSING";
    } else if (message.includes("REJECTED_APIKEY_INVALID")) {
      this.code = "APIKEY_INVALID";
    } else if (message.includes("Blocked for API Abuse")) {
      this.code = "RATE_LIMITED";
    }
  }
}

/**
 * Create an OCM client instance
 */
export function createOCMClient(options: OCMClientOptions): OCMClient {
  return new OCMClient(options);
}
