import type { ToolConfig } from "./types";
import { businessplanConfig } from "./businessplan";
import { gruendungskostenConfig } from "./gruendungskosten";
import { rechtsformConfig } from "./rechtsform";
import { markenFreischaltungConfig } from "./marken-freischaltung";
import { transparencySeriennummerConfig } from "./transparency-seriennummer";
import { influencerSteuerCheckConfig } from "./influencer-steuer-check";
import { prPaketRechnerConfig } from "./pr-paket-rechner";
import { tiktokShopChecklisteConfig } from "./tiktok-shop-checkliste";
import { ustIdNrConfig } from "./ust-idnr";
import { elsterZugangConfig } from "./elster-zugang";
import { gewerbeAbmeldenConfig } from "./gewerbe-abmelden";
import { steuertermine2027Config } from "./steuertermine-2027";
import { kleinunternehmerRechnerConfig } from "./kleinunternehmer-rechner";
import { dauerfristverlaengerungConfig } from "./dauerfristverlaengerung";
import { steuernummerUmrechnerConfig } from "./steuernummer-umrechner";

// Reihenfolge = Anzeige-Reihenfolge auf der Hub-Seite.
export const FREE_TOOLS: ToolConfig[] = [
  businessplanConfig,
  gruendungskostenConfig,
  rechtsformConfig,
  kleinunternehmerRechnerConfig,
  influencerSteuerCheckConfig,
  tiktokShopChecklisteConfig,
  prPaketRechnerConfig,
  steuernummerUmrechnerConfig,
  ustIdNrConfig,
  elsterZugangConfig,
  gewerbeAbmeldenConfig,
  steuertermine2027Config,
  dauerfristverlaengerungConfig,
  markenFreischaltungConfig,
  transparencySeriennummerConfig,
];

export const FREE_TOOL_BY_SLUG: Record<string, ToolConfig> = Object.fromEntries(
  FREE_TOOLS.map((t) => [t.slug, t])
);

export type { ToolConfig } from "./types";
