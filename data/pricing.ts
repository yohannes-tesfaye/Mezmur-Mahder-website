import type { LicenseCategoryId } from "@/data/licenses";
import type { LicenseCategoryId } from "@/lib/../data/licenses";

/**
 * Pricing is display-only. Exact amounts are editable here.
 * TODO-VERIFY: confirm final school pricing against management.
 */

export type NewLicensePrice = {
  id: LicenseCategoryId;
  /** Display range label handled in UI; stored as min/max for clarity. */
  minBirr: number;
  maxBirr: number;
};

export type UpgradePrice = {
  id: string;
  from: LicenseCategoryId;
  to: LicenseCategoryId;
  minBirr: number;
  maxBirr: number;
};

/** New license course price bands (ETB). */
export const newLicensePrices: NewLicensePrice[] = [
  { id: "motorcycle", minBirr: 20000, maxBirr: 25000 },
  { id: "automobile", minBirr: 20000, maxBirr: 25000 },
  { id: "taxi-1", minBirr: 25000, maxBirr: 30000 },
  { id: "taxi-2", minBirr: 25000, maxBirr: 30000 },
  { id: "public-1", minBirr: 25000, maxBirr: 30000 },
  { id: "public-2", minBirr: 25000, maxBirr: 30000 },
  { id: "dry-cargo-1", minBirr: 30000, maxBirr: 35000 },
  { id: "dry-cargo-2", minBirr: 30000, maxBirr: 35000 },
  { id: "dry-cargo-3", minBirr: 30000, maxBirr: 35000 },
  { id: "liquid-cargo-1", minBirr: 30000, maxBirr: 35000 },
  { id: "liquid-cargo-2", minBirr: 30000, maxBirr: 35000 },
];

/** Upgrade course prices (ETB), 5,000–10,000 range. Edit values here. */
export const upgradePrices: UpgradePrice[] = [
  { id: "up-mc-auto", from: "motorcycle", to: "automobile", minBirr: 5000, maxBirr: 10000 },
  { id: "up-mc-taxi1", from: "motorcycle", to: "taxi-1", minBirr: 5000, maxBirr: 10000 },
  { id: "up-mc-taxi2", from: "motorcycle", to: "taxi-2", minBirr: 5000, maxBirr: 10000 },
  { id: "up-auto-taxi1", from: "automobile", to: "taxi-1", minBirr: 5000, maxBirr: 10000 },
  { id: "up-auto-taxi2", from: "automobile", to: "taxi-2", minBirr: 5000, maxBirr: 10000 },
  { id: "up-auto-public1", from: "automobile", to: "public-1", minBirr: 5000, maxBirr: 10000 },
  { id: "up-taxi1-taxi2", from: "taxi-1", to: "taxi-2", minBirr: 5000, maxBirr: 10000 },
  { id: "up-taxi1-public1", from: "taxi-1", to: "public-1", minBirr: 5000, maxBirr: 10000 },
  { id: "up-taxi2-public1", from: "taxi-2", to: "public-1", minBirr: 5000, maxBirr: 10000 },
  { id: "up-taxi2-public2", from: "taxi-2", to: "public-2", minBirr: 5000, maxBirr: 10000 },
  { id: "up-public1-public2", from: "public-1", to: "public-2", minBirr: 5000, maxBirr: 10000 },
  { id: "up-dry1-dry2", from: "dry-cargo-1", to: "dry-cargo-2", minBirr: 5000, maxBirr: 10000 },
  { id: "up-dry2-dry3", from: "dry-cargo-2", to: "dry-cargo-3", minBirr: 5000, maxBirr: 10000 },
  { id: "up-liquid1-liquid2", from: "liquid-cargo-1", to: "liquid-cargo-2", minBirr: 5000, maxBirr: 10000 },
];

export function getNewLicensePrice(id: LicenseCategoryId): NewLicensePrice | undefined {
  return newLicensePrices.find((p) => p.id === id);
}

export function getUpgradesFrom(from: LicenseCategoryId): UpgradePrice[] {
  return upgradePrices.filter((u) => u.from === from);
}
