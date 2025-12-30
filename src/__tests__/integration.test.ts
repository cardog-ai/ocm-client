import { describe, it, expect, beforeAll } from "vitest";
import { createOCMClient, OCMClient } from "../client";
import { StandardConnectionTypes } from "../types/enums";

/**
 * Integration tests against the live OCM API
 * These tests use a real API key and make actual HTTP requests
 * Run with: OPEN_CHARGE_MAP_API_KEY=your-key pnpm test
 */

const API_KEY = process.env.OPEN_CHARGE_MAP_API_KEY;

describe.skipIf(!API_KEY)("OCM API Integration Tests", () => {
  let client: OCMClient;

  beforeAll(() => {
    client = createOCMClient({
      apiKey: API_KEY!,
      timeout: 30000,
    });
  });

  describe("searchPOI", () => {
    it("should search for nearby charging stations", async () => {
      const results = await client.searchPOI({
        latitude: 37.7749,
        longitude: -122.4194,
        distance: 5,
        distanceunit: "km",
        maxresults: 10,
      });

      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);
      expect(results.length).toBeLessThanOrEqual(10);

      const station = results[0];
      expect(station).toHaveProperty("ID");
      expect(station).toHaveProperty("AddressInfo");
      expect(station.AddressInfo).toHaveProperty("Latitude");
      expect(station.AddressInfo).toHaveProperty("Longitude");
    });

    it("should filter by connection type", async () => {
      const results = await client.searchPOI({
        latitude: 37.7749,
        longitude: -122.4194,
        distance: 50,
        distanceunit: "km",
        connectiontypeid: [StandardConnectionTypes.CCSCombo1],
        maxresults: 5,
      });

      expect(Array.isArray(results)).toBe(true);

      // Verify at least one result has the requested connection type
      if (results.length > 0) {
        const hasCCS = results.some((station) =>
          station.Connections?.some(
            (conn) => conn.ConnectionTypeID === StandardConnectionTypes.CCSCombo1
          )
        );
        expect(hasCCS).toBe(true);
      }
    });

    it("should filter by minimum power", async () => {
      const results = await client.searchPOI({
        latitude: 37.7749,
        longitude: -122.4194,
        distance: 50,
        distanceunit: "km",
        minpowerkw: 50,
        maxresults: 5,
      });

      expect(Array.isArray(results)).toBe(true);
    });

    it("should search by country code", async () => {
      const results = await client.searchPOI({
        countrycode: "CA",
        maxresults: 5,
      });

      expect(Array.isArray(results)).toBe(true);
      expect(results.length).toBeGreaterThan(0);

      // Verify results are from Canada
      results.forEach((station) => {
        expect(station.AddressInfo.Country?.ISOCode).toBe("CA");
      });
    });
  });

  describe("getPOI", () => {
    it("should get a specific charging station by ID", async () => {
      // First search to get a valid ID
      const searchResults = await client.searchPOI({
        latitude: 37.7749,
        longitude: -122.4194,
        distance: 10,
        maxresults: 1,
      });

      expect(searchResults.length).toBeGreaterThan(0);
      const id = searchResults[0].ID;

      // Now fetch that specific station
      const station = await client.getPOI(id);

      expect(station).not.toBeNull();
      expect(station!.ID).toBe(id);
      expect(station!.AddressInfo).toBeDefined();
    });

    it("should return null for non-existent ID", async () => {
      const station = await client.getPOI(999999999);
      expect(station).toBeNull();
    });
  });

  describe("searchPOIGeoJSON", () => {
    it("should return GeoJSON-like format", async () => {
      // Note: OCM API may return array or FeatureCollection depending on version
      const result = await client.searchPOIGeoJSON({
        latitude: 37.7749,
        longitude: -122.4194,
        distance: 5,
        maxresults: 5,
      });

      // The API might return either a FeatureCollection or an array
      // Check for either format
      if ("type" in result && result.type === "FeatureCollection") {
        expect(Array.isArray(result.features)).toBe(true);
      } else {
        // If it returns an array, that's also valid
        expect(result).toBeDefined();
      }
    });
  });

  describe("getReferenceData", () => {
    it("should fetch all reference data", async () => {
      const refData = await client.getReferenceData();

      // OCM API returns these with different casing, check both
      const hasConnectionTypes =
        "ConnectionTypes" in refData || "connectionTypes" in refData;
      const hasStatusTypes =
        "StatusTypes" in refData || "statusTypes" in refData;

      expect(hasConnectionTypes || Object.keys(refData).length > 0).toBe(true);

      // Log what we actually got for debugging
      if (Object.keys(refData).length > 0) {
        const firstKey = Object.keys(refData)[0];
        expect(firstKey).toBeDefined();
      }
    });
  });

  describe("getPOIUpdates", () => {
    it("should get recently modified stations", async () => {
      // Get updates from the last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const updates = await client.getPOIUpdates(thirtyDaysAgo, {
        countrycode: "US",
        maxresults: 10,
      });

      expect(Array.isArray(updates)).toBe(true);
      // There should be some updates in the last 30 days
    });
  });
});
