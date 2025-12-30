import { describe, it, expect } from "vitest";
import {
  StandardConnectionTypes,
  StandardStatusTypes,
  StandardUsageTypes,
  StandardCurrentTypes,
  ChargingLevels,
} from "../types/enums";

describe("Enums", () => {
  describe("StandardConnectionTypes", () => {
    it("should have correct values", () => {
      expect(StandardConnectionTypes.J1772).toBe(1);
      expect(StandardConnectionTypes.CHAdeMO).toBe(2);
      expect(StandardConnectionTypes.Type2Mennekes).toBe(25);
      expect(StandardConnectionTypes.CCSCombo1).toBe(32);
      expect(StandardConnectionTypes.CCSCombo2).toBe(33);
      expect(StandardConnectionTypes.Tesla).toBe(27);
      expect(StandardConnectionTypes.NACS).toBe(36);
    });
  });

  describe("StandardStatusTypes", () => {
    it("should have correct values", () => {
      expect(StandardStatusTypes.Unknown).toBe(0);
      expect(StandardStatusTypes.CurrentlyAvailable).toBe(50);
      expect(StandardStatusTypes.Operational).toBe(50);
      expect(StandardStatusTypes.NotOperational).toBe(100);
      expect(StandardStatusTypes.TemporarilyUnavailable).toBe(75);
    });
  });

  describe("StandardUsageTypes", () => {
    it("should have correct values", () => {
      expect(StandardUsageTypes.Public).toBe(1);
      expect(StandardUsageTypes.Private).toBe(2);
      expect(StandardUsageTypes.PublicMembershipRequired).toBe(4);
      expect(StandardUsageTypes.PublicPayAtLocation).toBe(5);
    });
  });

  describe("StandardCurrentTypes", () => {
    it("should have correct values", () => {
      expect(StandardCurrentTypes.AC_SinglePhase).toBe(10);
      expect(StandardCurrentTypes.AC_ThreePhase).toBe(20);
      expect(StandardCurrentTypes.DC).toBe(30);
    });
  });

  describe("ChargingLevels", () => {
    it("should have correct values", () => {
      expect(ChargingLevels.Level1).toBe(1);
      expect(ChargingLevels.Level2).toBe(2);
      expect(ChargingLevels.Level3_DCFastCharging).toBe(3);
    });
  });
});
