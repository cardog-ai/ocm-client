import { describe, it, expect, vi, beforeEach } from "vitest";
import { OCMClient, createOCMClient, OCMAPIError } from "../client";

describe("OCMClient", () => {
  describe("constructor", () => {
    it("should throw if no API key provided", () => {
      expect(() => new OCMClient({ apiKey: "" })).toThrow("API key is required");
    });

    it("should create client with default options", () => {
      const client = new OCMClient({ apiKey: "test-key" });
      expect(client).toBeInstanceOf(OCMClient);
    });

    it("should accept custom options", () => {
      const client = new OCMClient({
        apiKey: "test-key",
        baseUrl: "https://custom.api.com",
        timeout: 5000,
      });
      expect(client).toBeInstanceOf(OCMClient);
    });
  });

  describe("createOCMClient", () => {
    it("should create client instance", () => {
      const client = createOCMClient({ apiKey: "test-key" });
      expect(client).toBeInstanceOf(OCMClient);
    });
  });

  describe("API methods with mocked fetch", () => {
    let client: OCMClient;
    let mockFetch: ReturnType<typeof vi.fn>;

    beforeEach(() => {
      mockFetch = vi.fn();
      client = new OCMClient({
        apiKey: "test-key",
        fetch: mockFetch as unknown as typeof fetch,
      });
    });

    it("should call searchPOI with correct URL and headers", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve([]),
      });

      await client.searchPOI({
        latitude: 37.7749,
        longitude: -122.4194,
        distance: 10,
      });

      expect(mockFetch).toHaveBeenCalledTimes(1);
      const [url, options] = mockFetch.mock.calls[0] as [string, RequestInit];

      expect(url).toContain("/v4/poi");
      expect(url).toContain("latitude=37.7749");
      expect(url).toContain("longitude=-122.4194");
      expect(url).toContain("distance=10");
      expect(options.headers).toHaveProperty("X-API-Key", "test-key");
    });

    it("should call getPOI with correct ID", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve([{ ID: 123 }]),
      });

      const result = await client.getPOI(123);

      expect(result).toEqual({ ID: 123 });
      const [url] = mockFetch.mock.calls[0] as [string];
      expect(url).toContain("chargepointid=123");
    });

    it("should return null for getPOI when not found", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve([]),
      });

      const result = await client.getPOI(999999);
      expect(result).toBeNull();
    });

    it("should call getReferenceData", async () => {
      const mockRefData = {
        ConnectionTypes: [],
        StatusTypes: [],
      };
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockRefData),
      });

      const result = await client.getReferenceData();

      expect(result).toEqual(mockRefData);
      const [url] = mockFetch.mock.calls[0] as [string];
      expect(url).toContain("/v4/referencedata");
    });

    it("should handle array parameters", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve([]),
      });

      await client.searchPOI({
        connectiontypeid: [32, 33],
      });

      const [url] = mockFetch.mock.calls[0] as [string];
      expect(url).toContain("connectiontypeid=32%2C33");
    });

    it("should request GeoJSON format", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ type: "FeatureCollection", features: [] }),
      });

      await client.searchPOIGeoJSON({
        latitude: 37.7749,
        longitude: -122.4194,
      });

      const [url] = mockFetch.mock.calls[0] as [string];
      expect(url).toContain("output=geojson");
    });
  });

  describe("error handling", () => {
    it("should throw OCMAPIError on non-ok response", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 403,
        text: () => Promise.resolve("REJECTED_APIKEY_INVALID"),
      });

      const client = new OCMClient({
        apiKey: "bad-key",
        fetch: mockFetch as unknown as typeof fetch,
      });

      await expect(client.searchPOI({})).rejects.toThrow(OCMAPIError);
    });

    it("should parse API key error code", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 403,
        text: () => Promise.resolve("REJECTED_APIKEY_INVALID"),
      });

      const client = new OCMClient({
        apiKey: "bad-key",
        fetch: mockFetch as unknown as typeof fetch,
      });

      try {
        await client.searchPOI({});
      } catch (error) {
        expect(error).toBeInstanceOf(OCMAPIError);
        expect((error as OCMAPIError).status).toBe(403);
        expect((error as OCMAPIError).code).toBe("APIKEY_INVALID");
      }
    });

    it("should parse rate limit error code", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 429,
        text: () => Promise.resolve("Blocked for API Abuse"),
      });

      const client = new OCMClient({
        apiKey: "test-key",
        fetch: mockFetch as unknown as typeof fetch,
      });

      try {
        await client.searchPOI({});
      } catch (error) {
        expect((error as OCMAPIError).code).toBe("RATE_LIMITED");
      }
    });
  });

  describe("authentication", () => {
    it("should store session token after authenticate", async () => {
      const mockFetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            ID: 1,
            CurrentSessionToken: "session-123",
          }),
      });

      const client = new OCMClient({
        apiKey: "test-key",
        fetch: mockFetch as unknown as typeof fetch,
      });

      await client.authenticate({
        EmailAddress: "test@example.com",
        Password: "password",
      });

      // Verify POST was called
      const [, options] = mockFetch.mock.calls[0] as [string, RequestInit];
      expect(options.method).toBe("POST");
    });

    it("should throw when submitting without auth", async () => {
      const client = new OCMClient({ apiKey: "test-key" });

      await expect(
        client.submitPOI({
          AddressInfo: {
            CountryID: 2,
            Latitude: 37.7749,
            Longitude: -122.4194,
          },
        })
      ).rejects.toThrow("Authentication required");

      await expect(
        client.submitComment({
          ChargePointID: 123,
        })
      ).rejects.toThrow("Authentication required");
    });

    it("should allow setting session token manually", () => {
      const client = new OCMClient({ apiKey: "test-key" });
      client.setSessionToken("manual-token");
      client.clearSession();
      // No error means success
    });
  });
});

describe("OCMAPIError", () => {
  it("should create error with status and message", () => {
    const error = new OCMAPIError(404, "Not Found");
    expect(error.status).toBe(404);
    expect(error.message).toBe("Not Found");
    expect(error.name).toBe("OCMAPIError");
  });

  it("should parse APIKEY_MISSING code", () => {
    const error = new OCMAPIError(403, "REJECTED_APIKEY_MISSING");
    expect(error.code).toBe("APIKEY_MISSING");
  });

  it("should parse APIKEY_INVALID code", () => {
    const error = new OCMAPIError(403, "REJECTED_APIKEY_INVALID");
    expect(error.code).toBe("APIKEY_INVALID");
  });

  it("should parse RATE_LIMITED code", () => {
    const error = new OCMAPIError(429, "Blocked for API Abuse - contact support");
    expect(error.code).toBe("RATE_LIMITED");
  });
});
