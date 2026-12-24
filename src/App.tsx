import { lazy, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/hooks/useAuth";
import { AppErrorBoundary } from "@/components/AppErrorBoundary";
import { installChunkReloadHandler } from "@/lib/chunkReload";
import { TwoFactorGate } from "@/components/auth/TwoFactorGate";
const AppLayout = lazy(() => import("./layouts/AppLayout.tsx"));
import { PaywallGate } from "./components/PaywallGate.tsx";
import { AdminGate } from "./components/AdminGate.tsx";
import { useTrackPageview } from "./hooks/useTrackPageview";
import { isGruenderXIosApp, hideIosSplashScreen } from "./lib/iosApp";
import { attachIosDeepLinks } from "./lib/iosBridge";

// Alle großen Routen lazy laden, damit eingeloggte Nutzer auf /dashboard nie die Marketing-Startseite mitladen müssen.
const Index = lazy(() => import("./pages/Index.tsx"));
const AnbieterUebersicht = lazy(() => import("./pages/anbieter/AnbieterUebersicht.tsx"));
const AnbieterKategorie = lazy(() => import("./pages/anbieter/AnbieterKategorie.tsx"));
const WasIstGruenderx = lazy(() => import("./pages/aeo/WasIstGruenderx.tsx"));
const Leistungen = lazy(() => import("./pages/aeo/Leistungen.tsx"));
const VergleichGruenderDe = lazy(() => import("./pages/aeo/VergleichGruenderDe.tsx"));
const VergleichExcel = lazy(() => import("./pages/aeo/VergleichExcel.tsx"));
const VergleichSteuerberater = lazy(() => import("./pages/aeo/VergleichSteuerberater.tsx"));
const EnStart = lazy(() => import("./pages/en/EnStart.tsx"));
const EnWasIst = lazy(() => import("./pages/en/EnWasIst.tsx"));
const U18GewerbeAnmelden = lazy(() => import("./pages/aeo/U18GewerbeAnmelden.tsx"));
const GewerbeAnmeldenUebersicht = lazy(() => import("./pages/aeo/GewerbeAnmeldenUebersicht.tsx"));
const GewerbeAnmeldenLand = lazy(() => import("./pages/aeo/GewerbeAnmeldenLand.tsx"));
const Auth = lazy(() => import("./pages/Auth.tsx"));
const Willkommen = lazy(() => import("./pages/Willkommen.tsx"));
const ZahlungErfolgreich = lazy(() => import("./pages/ZahlungErfolgreich.tsx"));
const ZahlungAbgebrochen = lazy(() => import("./pages/ZahlungAbgebrochen.tsx"));
const ResetPassword = lazy(() => import("./pages/ResetPassword.tsx"));
const Checkout = lazy(() => import("./pages/Checkout.tsx"));
// Hinter dem Login: per Code-Splitting nachgeladen, hält das Startseiten-Bundle schlank (10/2026).
const Onboarding = lazy(() => import("./pages/Onboarding.tsx"));
// Hinter dem Login: per Code-Splitting nachgeladen, hält das Startseiten-Bundle schlank (10/2026).
const Dashboard = lazy(() => import("./pages/Dashboard.tsx"));
const Affiliate = lazy(() => import("./pages/Affiliate.tsx"));
// Hinter dem Login: per Code-Splitting nachgeladen, hält das Startseiten-Bundle schlank (10/2026).
const Playbooks = lazy(() => import("./pages/Playbooks.tsx"));
import NotFound from "./pages/NotFound.tsx";
import { AnalyticsCapture } from "@/components/AnalyticsCapture";
import { ConsentBanner } from "@/components/ConsentBanner";
import AktionsBanner from "@/components/AktionsBanner"; // Aktions-Banner 26.10.2026 (HQ aktionen.py)
import { initAdPixels } from "@/utils/adPixels";
import { istEinbettung, istErlaubterEinbettPfad, EINBETT_PFADE } from "@/lib/einbettung";
import { MailBestaetigenHinweis } from "@/components/MailBestaetigenHinweis";
import { AuthLinkFehler } from "@/components/AuthLinkFehler";

// Lazy: Cockpit-Tools (jedes Tool eigener Chunk, on-demand)
const SteuerCockpit = lazy(() => import("./pages/SteuerCockpit.tsx"));
const AmazonBuchungen = lazy(() => import("./pages/AmazonBuchungen.tsx"));
const BrandCheck = lazy(() => import("./pages/BrandCheck.tsx"));
const MarkenWizard = lazy(() => import("./pages/MarkenWizard.tsx"));
const MarkenMonitor = lazy(() => import("./pages/MarkenMonitor.tsx"));
const HoldingDesigner = lazy(() => import("./pages/HoldingDesigner.tsx"));
const EUAlternativen = lazy(() => import("./pages/EUAlternativen.tsx"));
const EntscheidungsEngine = lazy(() => import("./pages/EntscheidungsEngine.tsx"));
const AuszahlungOptimizer = lazy(() => import("./pages/AuszahlungOptimizer.tsx"));
const PreYearEndCheck = lazy(() => import("./pages/PreYearEndCheck.tsx"));
const KfzOptimizer = lazy(() => import("./pages/KfzOptimizer.tsx"));
const SubstanceChecker = lazy(() => import("./pages/SubstanceChecker.tsx"));
const DbaCfcRechner = lazy(() => import("./pages/DbaCfcRechner.tsx"));
const SalesTaxNexus = lazy(() => import("./pages/SalesTaxNexus.tsx"));
const CryptoSteuer = lazy(() => import("./pages/CryptoSteuer.tsx"));
const SettlementParser = lazy(() => import("./pages/SettlementParser.tsx"));
const LucidWizard = lazy(() => import("./pages/LucidWizard.tsx"));
const CeRohsGenerator = lazy(() => import("./pages/CeRohsGenerator.tsx"));
const WeeeCheck = lazy(() => import("./pages/WeeeCheck.tsx"));
const FoerderungDb = lazy(() => import("./pages/FoerderungDb.tsx"));
const UsLlcWizard = lazy(() => import("./pages/UsLlcWizard.tsx"));
const UsCreditCards = lazy(() => import("./pages/UsCreditCards.tsx"));
const BusinessCreditCards = lazy(() => import("./pages/BusinessCreditCards.tsx"));
const UstRechner = lazy(() => import("./pages/UstRechner.tsx"));
const UstVoranmeldung = lazy(() => import("./pages/UstVoranmeldung.tsx"));
const BuchhaltungssoftwareGuide = lazy(() => import("./pages/BuchhaltungssoftwareGuide.tsx"));
const AnlageEuer = lazy(() => import("./pages/AnlageEuer.tsx"));
const FseKapgWizard = lazy(() => import("./pages/FseKapgWizard.tsx"));
const FsePersgWizard = lazy(() => import("./pages/FsePersgWizard.tsx"));
const AbschreibungRechner = lazy(() => import("./pages/AbschreibungRechner.tsx"));
const HkLimitedWizard = lazy(() => import("./pages/HkLimitedWizard.tsx"));
const UsTaxHelper = lazy(() => import("./pages/UsTaxHelper.tsx"));
const HkTaxHelper = lazy(() => import("./pages/HkTaxHelper.tsx"));
const IntlBanking = lazy(() => import("./pages/IntlBanking.tsx"));
const BwaGenerator = lazy(() => import("./pages/BwaGenerator.tsx"));
const MargeTracker = lazy(() => import("./pages/MargeTracker.tsx"));
const ShopProfitRechner = lazy(() => import("./pages/ShopProfitRechner.tsx"));
const PensionOptimizer = lazy(() => import("./pages/PensionOptimizer.tsx"));
const KvOptimizer = lazy(() => import("./pages/KvOptimizer.tsx"));
const GewerbeCheck = lazy(() => import("./pages/GewerbeCheck.tsx"));
const SchwellenCheck = lazy(() => import("./pages/SchwellenCheck.tsx"));
const SteuerABC = lazy(() => import("./pages/SteuerABC.tsx"));
const BruttoNettoSolo = lazy(() => import("./pages/BruttoNettoSolo.tsx"));
const StundensatzRechner = lazy(() => import("./pages/StundensatzRechner.tsx"));
const AppUmsatzRechner = lazy(() => import("./pages/AppUmsatzRechner.tsx"));
const RunwayRechner = lazy(() => import("./pages/RunwayRechner.tsx"));
const StbCostBenefit = lazy(() => import("./pages/StbCostBenefit.tsx"));
const RechnungsGenerator = lazy(() => import("./pages/RechnungsGenerator.tsx"));
const GewerbeanmeldungWizard = lazy(() => import("./pages/GewerbeanmeldungWizard.tsx"));
const FseWizard = lazy(() => import("./pages/FseWizard.tsx"));
const ErsteSchritteRoadmap = lazy(() => import("./pages/ErsteSchritteRoadmap.tsx"));
const VersicherungsBasisCheck = lazy(() => import("./pages/VersicherungsBasisCheck.tsx"));
const ReisekostenLogger = lazy(() => import("./pages/ReisekostenLogger.tsx"));
const DatevMapper = lazy(() => import("./pages/DatevMapper.tsx"));
const StbHandoff = lazy(() => import("./pages/StbHandoff.tsx"));
const EcomRoadmap = lazy(() => import("./pages/EcomRoadmap.tsx"));
const LaborVergleich = lazy(() => import("./pages/LaborVergleich.tsx"));
const SalaryDividendOptimizer = lazy(() => import("./pages/SalaryDividendOptimizer.tsx"));
const VisaHelper = lazy(() => import("./pages/VisaHelper.tsx"));
const StbFinder = lazy(() => import("./pages/StbFinder.tsx"));
const AmazonUstEuUs = lazy(() => import("./pages/AmazonUstEuUs.tsx"));
const AmazonErstattungen = lazy(() => import("./pages/AmazonErstattungen.tsx"));
const Booking = lazy(() => import("./pages/Booking.tsx"));
const StbMatch = lazy(() => import("./pages/StbMatch.tsx"));
const RechtsformWizard = lazy(() => import("./pages/RechtsformWizard.tsx"));
const IpBoxVergleich = lazy(() => import("./pages/IpBoxVergleich.tsx"));
const IabRechner = lazy(() => import("./pages/IabRechner.tsx"));
const QuartalsSteuer = lazy(() => import("./pages/QuartalsSteuer.tsx"));
const Anbieter = lazy(() => import("./pages/Anbieter.tsx"));
const AnbieterDetail = lazy(() => import("./pages/AnbieterDetail.tsx"));
const PlaybookRun = lazy(() => import("./pages/PlaybookRun.tsx"));
const PlaybookPreview = lazy(() => import("./pages/PlaybookPreview.tsx"));
const FelixChat = lazy(() => import("./pages/FelixChat.tsx"));
const FelixChatsOverview = lazy(() => import("./pages/FelixChatsOverview.tsx"));
const Profile = lazy(() => import("./pages/Profile.tsx"));
const Admin = lazy(() => import("./pages/Admin.tsx"));
const Support = lazy(() => import("./pages/Support.tsx"));
const FAQ = lazy(() => import("./pages/FAQ.tsx"));
const Kontakt = lazy(() => import("./pages/Kontakt.tsx"));
const Impressum = lazy(() => import("./pages/Impressum.tsx"));
const Partner = lazy(() => import("./pages/Partner.tsx"));
const Angebot = lazy(() => import("./pages/Angebot.tsx"));
// Funnel 08.11.2026 (Offer-Page + Advertorials + Vergleich, Betreiber: wie AG1/Cocunat/Kinobody)
const FunnelStart = lazy(() => import("./pages/funnel/Start.tsx"));
const AdvFragebogen = lazy(() => import("./pages/funnel/AdvFragebogen.tsx"));
const ListicleGruendung = lazy(() => import("./pages/funnel/ListicleGruendung.tsx"));
const VergleichWege = lazy(() => import("./pages/funnel/VergleichWege.tsx"));
const Datenschutz = lazy(() => import("./pages/Datenschutz.tsx"));
const AGB = lazy(() => import("./pages/AGB.tsx"));
const Widerruf = lazy(() => import("./pages/Widerruf.tsx"));
const VertragWiderrufen = lazy(() => import("./pages/VertragWiderrufen.tsx"));
const VertragKuendigen = lazy(() => import("./pages/VertragKuendigen.tsx"));
const KuendigungBestaetigen = lazy(() => import("./pages/KuendigungBestaetigen.tsx"));
const MailBestaetigen = lazy(() => import("./pages/MailBestaetigen.tsx"));
const Gruendungspaket = lazy(() => import("./pages/Gruendungspaket.tsx"));
const GruendungspaketDanke = lazy(() => import("./pages/GruendungspaketDanke.tsx"));
const Ratgeber = lazy(() => import("./pages/Ratgeber.tsx"));
const RatgeberPost = lazy(() => import("./pages/RatgeberPost.tsx"));
const AdminBlog = lazy(() => import("./pages/AdminBlog.tsx"));
const Tools = lazy(() => import("./pages/Tools.tsx"));
const Lexikon = lazy(() => import("./pages/Lexikon.tsx"));
const LexikonBegriff = lazy(() => import("./pages/LexikonBegriff.tsx"));
const Buero = lazy(() => import("./pages/Buero.tsx"));
const BueroSeite = lazy(() => import("./pages/BueroSeite.tsx"));
const UsLlcOffer = lazy(() => import("./pages/UsLlcOffer.tsx"));
const GruendungKomplett = lazy(() => import("./pages/GruendungKomplett.tsx"));
// Tool-/Guide-Landings: Seiten-Chunk und die Datendatei des Slugs parallel laden (kein Wasserfall).
const mitLandingDaten = <T,>(seite: () => Promise<T>) => () => {
  void import("./lib/landingDaten").then((m) => m.vorladenFuerPfad(window.location.pathname));
  return seite();
};
const ToolLanding = lazy(mitLandingDaten(() => import("./pages/ToolLanding.tsx")));
const ToolTrialPage = lazy(() => import("./pages/ToolTrialPage.tsx"));
const EinbettenLucid = lazy(() => import("./pages/EinbettenLucid.tsx")); // einbettbarer Rechner 11.11.2026
const Preise = lazy(() => import("./pages/Preise.tsx"));
const GuidesIndex = lazy(() => import("./pages/GuidesIndex.tsx"));
const GuideLanding = lazy(mitLandingDaten(() => import("./pages/GuideLanding.tsx")));
const ZielgruppeLanding = lazy(() => import("./pages/ZielgruppeLanding.tsx"));
const TippsBestaetigt = lazy(() => import("./pages/TippsBestaetigt.tsx"));
const GratisTools = lazy(() => import("./pages/GratisTools.tsx"));
const GruendungszuschussCheck = lazy(() => import("./pages/GruendungszuschussCheck.tsx"));
const GruendungsUnterlagen = lazy(() => import("./pages/GruendungsUnterlagen.tsx"));
const EinstiegsgeldRechner = lazy(() => import("./pages/EinstiegsgeldRechner.tsx"));
const BafaBeratungCheck = lazy(() => import("./pages/BafaBeratungCheck.tsx"));
const PitchDeckGenerator = lazy(() => import("./pages/PitchDeckGenerator.tsx"));
const SteuerFristenKalender = lazy(() => import("./pages/SteuerFristenKalender.tsx"));
const ScheinselbststaendigkeitCheck = lazy(() => import("./pages/ScheinselbststaendigkeitCheck.tsx"));
const WasSichAendert = lazy(() => import("./pages/WasSichAendert.tsx"));
const KiKennzeichnung = lazy(() => import("./pages/KiKennzeichnung.tsx"));
const ERechnungCheck = lazy(() => import("./pages/ERechnungCheck.tsx"));
const KsaCheck = lazy(() => import("./pages/KsaCheck.tsx"));
const GzPhase2Bericht = lazy(() => import("./pages/GzPhase2Bericht.tsx"));
const BankgespraechVorbereitung = lazy(() => import("./pages/BankgespraechVorbereitung.tsx"));
const GruendungsberatungFinden = lazy(() => import("./pages/GruendungsberatungFinden.tsx"));
const EventRadar = lazy(() => import("./pages/EventRadar.tsx"));
const ERechnungLesen = lazy(() => import("./pages/ERechnungLesen.tsx"));
const PdfInERechnung = lazy(() => import("./pages/PdfInERechnung.tsx"));
const MitgruenderBoerse = lazy(() => import("./pages/MitgruenderBoerse.tsx"));
const MahnungGenerator = lazy(() => import("./pages/MahnungGenerator.tsx"));
const KleinunternehmerWaechter = lazy(() => import("./pages/KleinunternehmerWaechter.tsx"));
const ChancenRadar = lazy(() => import("./pages/ChancenRadar.tsx"));
const HackathonStarterKit = lazy(() => import("./pages/HackathonStarterKit.tsx"));
const StartupGuthaben = lazy(() => import("./pages/StartupGuthaben.tsx"));
const KiAssistent = lazy(() => import("./pages/KiAssistent.tsx"));
const GruenderEvents = lazy(() => import("./pages/GruenderEvents.tsx"));
const GruenderChancen = lazy(() => import("./pages/GruenderChancen.tsx"));
const ChancenBestaetigt = lazy(() => import("./pages/ChancenBestaetigt.tsx"));
const FreeToolRoute = lazy(() => import("./pages/FreeToolRoute.tsx"));
const Vorlagen = lazy(() => import("./pages/Vorlagen.tsx"));
const VorlageDetail = lazy(() => import("./pages/VorlageDetail.tsx"));
const VorlagenKategorie = lazy(() => import("./pages/VorlagenKategorie.tsx"));
const ListiclesIndex = lazy(() => import("./pages/ListiclesIndex.tsx"));
const ListicleDetail = lazy(() => import("./pages/ListicleDetail.tsx"));
const QuizIndex = lazy(() => import("./pages/QuizIndex.tsx"));
const QuizPlay = lazy(() => import("./pages/QuizPlay.tsx"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 15 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const RouteTracker = () => { useTrackPageview(); return null; };

const IosDeepLinkBridge = () => {
  const navigate = useNavigate();
  useEffect(() => {
    hideIosSplashScreen();
    try {
      return attachIosDeepLinks((target) => navigate(target));
    } catch {
      return undefined;
    }
  }, [navigate]);
  return null;
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Hash-Anker (z.B. /#leistungen) respektieren statt nach oben zu springen.
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const PageFallback = () => (
  <div className="min-h-[100dvh] bg-background">
    <div className="container max-w-5xl px-4 py-10">
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-28 rounded-md bg-secondary" />
        <div className="h-8 w-2/3 rounded-lg bg-secondary" />
        <div className="h-4 w-1/2 rounded-md bg-secondary" />
        <div className="mt-6 h-36 w-full rounded-2xl border border-border/60 bg-white/80" />
      </div>
    </div>
  </div>
);

// Laedt Meta-Pixel und Google-Tag nach, sobald eine Einwilligung vorliegt --
// aus einem frueheren Besuch sofort, sonst in dem Moment der Zustimmung.
// Auf Modulebene, damit es genau einmal laeuft.
// Einbettung (/einbetten/*) auf fremden Seiten: keine Werbe-Pixel, kein Banner, kein Tracking (11.11.2026)
const EINBETTUNG = istEinbettung();

/** Sicherheitsprüfung 11.11.2026: Im iframe einer fremden Seite darf nur der Rechner laufen. Jeder interne
 *  Seitenwechsel (Link im Rechner) öffnet sich in einem neuen Tab; der Rahmen springt zurück auf den Rechner. */
const EinbettungsWache = () => {
  const ort = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (istErlaubterEinbettPfad(ort.pathname)) return;
    window.open(window.location.origin + ort.pathname + ort.search + ort.hash, "_blank", "noopener");
    navigate(EINBETT_PFADE[0], { replace: true });
  }, [ort.pathname, ort.search, ort.hash, navigate]);
  return null;
};
const IOS_APP = isGruenderXIosApp();
if (!EINBETTUNG && !IOS_APP) initAdPixels();
// Alte Chunks nach einem Deploy: einmal neu laden statt weisser Seite.
installChunkReloadHandler();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster richColors position="top-center" />
      <BrowserRouter>
        <AuthProvider>
          <ScrollToTop />
          {EINBETTUNG && <EinbettungsWache />}
          {!EINBETTUNG && <RouteTracker />}
          {!EINBETTUNG && <AnalyticsCapture />}
          {!EINBETTUNG && !IOS_APP && <ConsentBanner />}
          {!EINBETTUNG && !IOS_APP && <AktionsBanner />}
          {!EINBETTUNG && <MailBestaetigenHinweis />}
          {!EINBETTUNG && <AuthLinkFehler />}
          <AppErrorBoundary>
          <IosDeepLinkBridge />
          <TwoFactorGate>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              {/* pay-first: hier entsteht das Konto, nachdem gezahlt wurde. */}
              <Route path="/willkommen" element={<Willkommen />} />
              <Route path="/zahlung-erfolgreich" element={<ZahlungErfolgreich />} />
              <Route path="/zahlung-abgebrochen" element={<ZahlungAbgebrochen />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/onboarding" element={<Onboarding />} />
              {/* /faq lag bis 19.07.2026 innerhalb von <AppLayout>. Das Layout
                  leitet anonyme Besucher weg (siehe AppLayout: if (!user) …),
                  wodurch die Seite für Ausgeloggte UND für Crawler nie rendert:
                  Der Prerender schrieb dort den Head der Startseite hinein
                  (canonical https://gruenderx.de/, generischer Titel, leerer
                  Body), obwohl FAQ.tsx vollständige Seo-Tags samt JSON-LD setzt
                  und die Route in der sitemap.xml steht. Die Seite rendert ihre
                  eigene CockpitShell und braucht AppLayout nicht. */}
              <Route path="/faq" element={<FAQ />} />
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<PaywallGate title="Dashboard"><Dashboard /></PaywallGate>} />
                <Route path="/affiliate" element={<Affiliate />} />
                <Route path="/cockpit/steuer" element={<PaywallGate title="Steuer-Dashboard"><SteuerCockpit /></PaywallGate>} />
                <Route path="/cockpit/amazon-buchungen" element={<PaywallGate title="Steuer-Dashboard"><AmazonBuchungen /></PaywallGate>} />
                <Route path="/cockpit/check" element={<PaywallGate title="Brand-Check"><BrandCheck /></PaywallGate>} />
                <Route path="/cockpit/marken-wizard" element={<PaywallGate title="Marken-Wizard"><MarkenWizard /></PaywallGate>} />
                <Route path="/cockpit/marken-monitor" element={<PaywallGate title="Marken-Monitor"><MarkenMonitor /></PaywallGate>} />
                <Route path="/cockpit/holding-designer" element={<PaywallGate title="Holding-Designer"><HoldingDesigner /></PaywallGate>} />
                <Route path="/cockpit/eu-alternativen" element={<PaywallGate title="EU-Alternativen"><EUAlternativen /></PaywallGate>} />
                <Route path="/cockpit/ip-box" element={<PaywallGate title="IP-Box-Vergleich"><IpBoxVergleich /></PaywallGate>} />
                <Route path="/cockpit/iab-rechner" element={<PaywallGate title="IAB-Rechner"><IabRechner /></PaywallGate>} />
                <Route path="/cockpit/quartals-steuer" element={<PaywallGate title="Quartals-Steuerschätzung"><QuartalsSteuer /></PaywallGate>} />
                <Route path="/cockpit/entscheidungs-engine" element={<PaywallGate title="Entscheidungs-Engine"><EntscheidungsEngine /></PaywallGate>} />
                <Route path="/cockpit/auszahlung-optimizer" element={<PaywallGate title="Auszahlung-Optimizer"><AuszahlungOptimizer /></PaywallGate>} />
                <Route path="/cockpit/pre-year-end" element={<PaywallGate title="Pre-Year-End-Check"><PreYearEndCheck /></PaywallGate>} />
                <Route path="/cockpit/kfz-optimizer" element={<PaywallGate title="Kfz-Optimizer"><KfzOptimizer /></PaywallGate>} />
                <Route path="/cockpit/substance-checker" element={<PaywallGate title="Substance-Checker"><SubstanceChecker /></PaywallGate>} />
                <Route path="/cockpit/dba-cfc" element={<PaywallGate title="DBA-CFC-Rechner"><DbaCfcRechner /></PaywallGate>} />
                <Route path="/cockpit/sales-tax-nexus" element={<PaywallGate title="Sales-Tax-Nexus"><SalesTaxNexus /></PaywallGate>} />
                <Route path="/cockpit/crypto-steuer" element={<PaywallGate title="Crypto-Steuer"><CryptoSteuer /></PaywallGate>} />
                <Route path="/cockpit/settlement-parser" element={<PaywallGate title="Settlement-Parser"><SettlementParser /></PaywallGate>} />
                <Route path="/cockpit/lucid-wizard" element={<PaywallGate title="LUCID-Wizard"><LucidWizard /></PaywallGate>} />
                <Route path="/cockpit/ce-generator" element={<PaywallGate title="CE/RoHS-Generator"><CeRohsGenerator /></PaywallGate>} />
                <Route path="/cockpit/weee-check" element={<PaywallGate title="WEEE/EAR-Check"><WeeeCheck /></PaywallGate>} />
                <Route path="/cockpit/foerderung" element={<PaywallGate title="Förderung-Datenbank"><FoerderungDb /></PaywallGate>} />
                <Route path="/cockpit/us-llc-wizard" element={<PaywallGate title="US-LLC-Wizard"><UsLlcWizard /></PaywallGate>} />
                <Route path="/cockpit/us-kreditkarten" element={<PaywallGate title="US-Kreditkarten-Guide"><UsCreditCards /></PaywallGate>} />
                <Route path="/cockpit/geschaeftskreditkarten" element={<PaywallGate title="Geschäftskreditkarten-Vergleich"><BusinessCreditCards /></PaywallGate>} />
                <Route path="/cockpit/ust-rechner" element={<PaywallGate title="USt-Rechner"><UstRechner /></PaywallGate>} />
                <Route path="/cockpit/ust-voranmeldung" element={<PaywallGate title="USt-Voranmeldung"><UstVoranmeldung /></PaywallGate>} />
                <Route path="/cockpit/buchhaltungssoftware-guide" element={<PaywallGate title="Buchhaltungssoftware-Guide"><BuchhaltungssoftwareGuide /></PaywallGate>} />
                <Route path="/cockpit/anlage-euer" element={<PaywallGate title="Anlage EÜR Walkthrough"><AnlageEuer /></PaywallGate>} />
                <Route path="/cockpit/fse-kapitalgesellschaft" element={<PaywallGate title="FsE Kapitalgesellschaft"><FseKapgWizard /></PaywallGate>} />
                <Route path="/cockpit/fse-personengesellschaft" element={<PaywallGate title="FsE Personengesellschaft"><FsePersgWizard /></PaywallGate>} />
                <Route path="/cockpit/abschreibung" element={<PaywallGate title="Abschreibungs-Erklärer"><AbschreibungRechner /></PaywallGate>} />
                <Route path="/cockpit/hk-limited-wizard" element={<PaywallGate title="HK-Limited-Wizard"><HkLimitedWizard /></PaywallGate>} />
                <Route path="/cockpit/us-tax-helper" element={<PaywallGate title="US-Tax-Helper"><UsTaxHelper /></PaywallGate>} />
                <Route path="/cockpit/hk-tax-helper" element={<PaywallGate title="HK-Tax-Helper"><HkTaxHelper /></PaywallGate>} />
                <Route path="/cockpit/intl-banking" element={<PaywallGate title="Intl. Banking"><IntlBanking /></PaywallGate>} />
                <Route path="/cockpit/bwa-generator" element={<PaywallGate title="BWA-Generator"><BwaGenerator /></PaywallGate>} />
                <Route path="/cockpit/marge-tracker" element={<PaywallGate title="Marge-Tracker"><MargeTracker /></PaywallGate>} />
                <Route path="/cockpit/shop-profit-rechner" element={<PaywallGate title="Shop-Profit-Rechner"><ShopProfitRechner /></PaywallGate>} />
                <Route path="/cockpit/pension-optimizer" element={<PaywallGate title="Pension-Optimizer"><PensionOptimizer /></PaywallGate>} />
                <Route path="/cockpit/kv-optimizer" element={<PaywallGate title="KV-Optimizer"><KvOptimizer /></PaywallGate>} />
                <Route path="/community/mitgruender" element={<PaywallGate title="Mitgründer-Börse"><MitgruenderBoerse /></PaywallGate>} />
                <Route path="/cockpit/mahnung" element={<PaywallGate title="Mahnungs-Generator"><MahnungGenerator /></PaywallGate>} />
                <Route path="/cockpit/kleinunternehmer-waechter" element={<PaywallGate title="Kleinunternehmer-Wächter"><KleinunternehmerWaechter /></PaywallGate>} />
                <Route path="/cockpit/chancen-radar" element={<PaywallGate title="Chancen-Radar"><ChancenRadar /></PaywallGate>} />
                <Route path="/cockpit/event-radar" element={<PaywallGate title="Event-Radar"><EventRadar /></PaywallGate>} />
                <Route path="/cockpit/steuerkalender" element={<PaywallGate title="Steuer- & Fristenkalender"><SteuerFristenKalender /></PaywallGate>} />
                <Route path="/cockpit/aktuell" element={<PaywallGate title="Was sich ändert"><WasSichAendert /></PaywallGate>} />
                <Route path="/cockpit/ki-kennzeichnung" element={<PaywallGate title="KI-Kennzeichnung"><KiKennzeichnung /></PaywallGate>} />
                <Route path="/cockpit/e-rechnung-check" element={<PaywallGate title="E-Rechnung: ab wann für dich"><ERechnungCheck /></PaywallGate>} />
                <Route path="/cockpit/ksa-check" element={<PaywallGate title="Künstlersozialabgabe-Check"><KsaCheck /></PaywallGate>} />
                <Route path="/cockpit/scheinselbststaendigkeit" element={<PaywallGate title="Scheinselbstständigkeits-Check"><ScheinselbststaendigkeitCheck /></PaywallGate>} />
                <Route path="/cockpit/gz-phase2" element={<PaywallGate title="Gründungszuschuss Phase 2"><GzPhase2Bericht /></PaywallGate>} />
                <Route path="/cockpit/bankgespraech" element={<PaywallGate title="Bankgespräch & KfW-StartGeld"><BankgespraechVorbereitung /></PaywallGate>} />
                <Route path="/cockpit/pitch-deck" element={<PaywallGate title="Pitch-Deck-Generator"><PitchDeckGenerator /></PaywallGate>} />
                <Route path="/cockpit/gruendungsunterlagen" element={<PaywallGate title="Finanzplan-Generator"><GruendungsUnterlagen /></PaywallGate>} />
                <Route path="/cockpit/einstiegsgeld" element={<PaywallGate title="Einstiegsgeld-Rechner"><EinstiegsgeldRechner /></PaywallGate>} />
                <Route path="/cockpit/bafa-beratung" element={<PaywallGate title="BAFA-Beratungsförderung"><BafaBeratungCheck /></PaywallGate>} />
                <Route path="/cockpit/gruendungszuschuss" element={<PaywallGate title="Gründungszuschuss-Check"><GruendungszuschussCheck /></PaywallGate>} />
                <Route path="/cockpit/gewerbe-check" element={<PaywallGate title="Brauche ich ein Gewerbe?"><GewerbeCheck /></PaywallGate>} />
                <Route path="/cockpit/schwellen-check" element={<PaywallGate title="Nebenerwerb-Schwellen-Check"><SchwellenCheck /></PaywallGate>} />
                <Route path="/cockpit/steuer-abc" element={<PaywallGate title="Steuer-ABC Glossar"><SteuerABC /></PaywallGate>} />
                <Route path="/cockpit/brutto-netto-solo" element={<PaywallGate title="Brutto-Netto Solo-Selbstständig"><BruttoNettoSolo /></PaywallGate>} />
                <Route path="/cockpit/stundensatz-rechner" element={<PaywallGate title="Stundensatz-Rechner für Anfänger"><StundensatzRechner /></PaywallGate>} />
                <Route path="/cockpit/app-umsatz-rechner" element={<PaywallGate title="App-Store-Umsatz-Rechner"><AppUmsatzRechner /></PaywallGate>} />
                <Route path="/cockpit/runway-rechner" element={<PaywallGate title="Runway- & Burn-Rate-Rechner"><RunwayRechner /></PaywallGate>} />
                <Route path="/cockpit/stb-cost-benefit" element={<PaywallGate title="Steuerberater Cost-Benefit-Check"><StbCostBenefit /></PaywallGate>} />
                <Route path="/cockpit/rechnungs-generator" element={<PaywallGate title="Rechnungs-Generator (PDF)"><RechnungsGenerator /></PaywallGate>} />
                <Route path="/cockpit/gewerbeanmeldung-wizard" element={<PaywallGate title="Gewerbeanmeldung-Wizard"><GewerbeanmeldungWizard /></PaywallGate>} />
                <Route path="/cockpit/fse-wizard" element={<PaywallGate title="Fragebogen zur steuerlichen Erfassung (FsE)"><FseWizard /></PaywallGate>} />
                <Route path="/cockpit/erste-schritte-roadmap" element={<PaywallGate title="Erste-Schritte-Roadmap"><ErsteSchritteRoadmap /></PaywallGate>} />
                <Route path="/cockpit/versicherungs-basis-check" element={<PaywallGate title="Versicherungs-Basis-Check Solo"><VersicherungsBasisCheck /></PaywallGate>} />
                <Route path="/cockpit/reisekosten-logger" element={<PaywallGate title="Reisekosten-Logger"><ReisekostenLogger /></PaywallGate>} />
                <Route path="/cockpit/datev-mapper" element={<PaywallGate title="DATEV-Mapper"><DatevMapper /></PaywallGate>} />
                <Route path="/cockpit/stb-handoff" element={<PaywallGate title="StB-Hand-off"><StbHandoff /></PaywallGate>} />
                <Route path="/cockpit/ecom-roadmap" element={<PaywallGate title="ECom-Brand-Roadmap"><EcomRoadmap /></PaywallGate>} />
                <Route path="/cockpit/labor-vergleich" element={<PaywallGate title="Labor-Anbieter-Vergleich"><LaborVergleich /></PaywallGate>} />
                <Route path="/cockpit/salary-dividende" element={<PaywallGate title="Salary-vs-Dividende"><SalaryDividendOptimizer /></PaywallGate>} />
                <Route path="/cockpit/visa-helper" element={<PaywallGate title="Visa-Helper"><VisaHelper /></PaywallGate>} />
                <Route path="/cockpit/stb-finder" element={<PaywallGate title="StB-Auswahl-Wizard"><StbFinder /></PaywallGate>} />
                <Route path="/cockpit/amazon-ust" element={<PaywallGate title="Amazon-USt EU vs US"><AmazonUstEuUs /></PaywallGate>} />
                <Route path="/cockpit/amazon-erstattungen" element={<PaywallGate title="Amazon Erstattungen & Seller-Automation"><AmazonErstattungen /></PaywallGate>} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/cockpit/stb-match" element={<PaywallGate title="StB-Match"><StbMatch /></PaywallGate>} />
                <Route path="/wizard/rechtsform" element={<PaywallGate title="Rechtsform-Wizard"><RechtsformWizard /></PaywallGate>} />
                <Route path="/playbooks" element={<PaywallGate title="Alle Guides"><Playbooks /></PaywallGate>} />
                <Route path="/playbook/preview/:slug" element={<PaywallGate title="Guide"><PlaybookPreview /></PaywallGate>} />
                <Route path="/playbook/:runId" element={<PaywallGate title="Guide"><PlaybookRun /></PaywallGate>} />
                <Route path="/cockpit/anbieter" element={<PaywallGate title="Anbieter-Vergleich"><Anbieter /></PaywallGate>} />
                <Route path="/anbieter/:slug" element={<PaywallGate title="Anbieter-Vergleich"><AnbieterDetail /></PaywallGate>} />
                <Route path="/felix" element={<PaywallGate title="Felix-Chat"><FelixChat /></PaywallGate>} />
                <Route path="/felix/chats" element={<PaywallGate title="Chatverlauf"><FelixChatsOverview /></PaywallGate>} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={<AdminGate><Admin /></AdminGate>} />
                <Route path="/admin/blog" element={<AdminGate><AdminBlog /></AdminGate>} />
                <Route path="/support" element={<Support />} />
              </Route>
              <Route path="/kontakt" element={<Kontakt />} />
              {/* Affiliate-Support-Seite fuer den Digistore24-Marktplatz: muss
                  oeffentlich (ohne Login) erreichbar bleiben. */}
              <Route path="/partner" element={<Partner />} />
              {/* Affiliate-Verkaufsseite (Digistore24): nur DS24-Checkout, oeffentlich */}
              <Route path="/angebot" element={<Angebot />} />
              <Route path="/start" element={<FunnelStart />} />
              <Route path="/anzeige/fragebogen-steuerliche-erfassung" element={<AdvFragebogen />} />
              <Route path="/anzeige/gruendung-5-gruende" element={<ListicleGruendung />} />
              <Route path="/vergleich/gruendung-selbst-steuerberater-gruenderx" element={<VergleichWege />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/datenschutz" element={<Datenschutz />} />
              <Route path="/agb" element={<AGB />} />
              <Route path="/widerruf" element={<Widerruf />} />
              {/* Widerrufsfunktion § 356a BGB (26.10.2026) */}
              <Route path="/vertrag-widerrufen" element={<VertragWiderrufen />} />
              <Route path="/kuendigen" element={<VertragKuendigen />} />
              <Route path="/kuendigen/bestaetigen" element={<KuendigungBestaetigen />} />
              <Route path="/mail-bestaetigen" element={<MailBestaetigen />} />
              {/* Gründungspaket 2026 (Freigabe #5): Einmalkauf, Kauf-Knopf hinter VITE_GRUENDUNGSPAKET_VERKAUF */}
              <Route path="/gruendungspaket" element={<Gruendungspaket />} />
              <Route path="/gruendungspaket/danke" element={<GruendungspaketDanke />} />
              <Route path="/ratgeber" element={<Ratgeber />} />
              <Route path="/ratgeber/:slug" element={<RatgeberPost />} />
              {/* Lexikon (12.11.2026): Begriffe aus src/data/lexikon/katalog.ts */}
              <Route path="/lexikon" element={<Lexikon />} />
              <Route path="/lexikon/:slug" element={<LexikonBegriff />} />
              {/* Büro-Kaufberatung (15.11.2026): Seiten aus src/data/buero/katalog.ts */}
              <Route path="/buero" element={<Buero />} />
              <Route path="/buero/:slug" element={<BueroSeite />} />
              {/* Anzeigen-Landingpage der Meta-Kampagne. noindex, ohne globale
                  Navigation -- siehe Kommentar in UsLlcOffer.tsx. */}
              <Route path="/us-llc-30-tage" element={<UsLlcOffer />} />
              <Route path="/gruendung-komplett" element={<GruendungKomplett />} />
              <Route path="/tools" element={<Tools />} />
              {/* Eine kostenlose Nutzung ohne Konto (Ergebnis gegen E-Mail). */}
              <Route path="/tools/:slug/gratis" element={<ToolTrialPage />} />
              <Route path="/einbetten/verpackungslizenz-rechner" element={<EinbettenLucid />} />
              <Route path="/tools/:slug" element={<ToolLanding />} />
              <Route path="/preise" element={<Preise />} />
              <Route path="/guides" element={<GuidesIndex />} />
              <Route path="/guides/:slug" element={<GuideLanding />} />
              {/* Zielgruppen-Landings (12-70 & Use Cases) */}
              <Route path="/influencer" element={<ZielgruppeLanding slug="influencer" />} />
              <Route path="/tiktok-shop" element={<ZielgruppeLanding slug="tiktok-shop" />} />
              <Route path="/amazon-haendler" element={<ZielgruppeLanding slug="amazon-haendler" />} />
              <Route path="/u18-gruenden" element={<ZielgruppeLanding slug="u18-gruenden" />} />
              {/* Öffentlicher Anbieter-Vergleich (AEO 08.12.2026): Übersicht + Kategorieseiten, Mitglieder → /cockpit/anbieter */}
              <Route path="/anbieter" element={<AnbieterUebersicht />} />
              <Route path="/anbieter/kategorie/:slug" element={<AnbieterKategorie />} />
              {/* AEO-Konzeptseiten (Betreiber-Freigabe 08.12.2026) */}
              <Route path="/was-ist-gruenderx" element={<WasIstGruenderx />} />
              <Route path="/leistungen" element={<Leistungen />} />
              <Route path="/vergleich/gruenderx-vs-gruender-de" element={<VergleichGruenderDe />} />
              <Route path="/vergleich/gruenderx-vs-excel" element={<VergleichExcel />} />
              <Route path="/vergleich/gruenderx-vs-steuerberater" element={<VergleichSteuerberater />} />
              <Route path="/en" element={<EnStart />} />
              <Route path="/en/what-is-gruenderx" element={<EnWasIst />} />
              <Route path="/u18-gruenden/gewerbe-anmelden" element={<U18GewerbeAnmelden />} />
              <Route path="/gewerbe-anmelden" element={<GewerbeAnmeldenUebersicht />} />
              <Route path="/gewerbe-anmelden/:land" element={<GewerbeAnmeldenLand />} />
              <Route path="/studenten-azubis" element={<ZielgruppeLanding slug="studenten-azubis" />} />
              <Route path="/nebengewerbe" element={<ZielgruppeLanding slug="nebengewerbe" />} />
              <Route path="/webseite-und-app" element={<ZielgruppeLanding slug="webseite-und-app" />} />
              <Route path="/gruenden-ab-50" element={<ZielgruppeLanding slug="gruenden-ab-50" />} />
              <Route path="/us-setup" element={<ZielgruppeLanding slug="us-setup" />} />
              <Route path="/freelancer-agentur" element={<ZielgruppeLanding slug="freelancer-agentur" />} />
              {/* Interaktive Quizze, Umfragen & Listicles (SEO + Gamification) */}
              <Route path="/quiz" element={<QuizIndex />} />
              <Route path="/quiz/:slug" element={<QuizPlay />} />
              <Route path="/umfrage/:slug" element={<QuizPlay />} />
              <Route path="/listicles" element={<ListiclesIndex />} />
              <Route path="/listicles/:slug" element={<ListicleDetail />} />
              <Route path="/tipps-bestaetigt" element={<TippsBestaetigt />} />
              {/* Kostenlose Lead-Magnet-Tools (Ergebnis gegen E-Mail, kein Konto) */}
              <Route path="/gratis-tools" element={<GratisTools />} />
              {/* Vorlagen-Bibliothek: Download gegen bestätigte E-Mail (Double-Opt-in), kein Konto */}
              <Route path="/vorlagen" element={<Vorlagen />} />
              <Route path="/vorlagen/kategorie/:key" element={<VorlagenKategorie />} />
              <Route path="/vorlagen/:slug" element={<VorlageDetail />} />
              <Route path="/gruender-events" element={<GruenderEvents />} />
              <Route path="/gruender-chancen" element={<GruenderChancen />} />
              <Route path="/chancen-bestaetigt" element={<ChancenBestaetigt />} />
              <Route path="/hackathon-starter-kit" element={<HackathonStarterKit />} />
              <Route path="/startup-guthaben" element={<StartupGuthaben />} />
              <Route path="/ki-assistent" element={<KiAssistent />} />
              <Route path="/gruendungsberatung" element={<GruendungsberatungFinden />} />
              <Route path="/e-rechnung-lesen" element={<ERechnungLesen />} />
              <Route path="/pdf-in-e-rechnung-umwandeln" element={<PdfInERechnung />} />
              <Route path="/businessplan-erstellen" element={<FreeToolRoute slug="businessplan-erstellen" />} />
              <Route path="/gruendungskosten-rechner" element={<FreeToolRoute slug="gruendungskosten-rechner" />} />
              <Route path="/rechtsform-finden" element={<FreeToolRoute slug="rechtsform-finden" />} />
              <Route path="/influencer-steuer-check" element={<FreeToolRoute slug="influencer-steuer-check" />} />
              <Route path="/tiktok-shop-checkliste" element={<FreeToolRoute slug="tiktok-shop-checkliste" />} />
              <Route path="/pr-paket-rechner" element={<FreeToolRoute slug="pr-paket-rechner" />} />
              <Route path="/ust-id-beantragen" element={<FreeToolRoute slug="ust-id-beantragen" />} />
              <Route path="/elster-zertifikat-beantragen" element={<FreeToolRoute slug="elster-zertifikat-beantragen" />} />
              <Route path="/gewerbe-abmelden" element={<FreeToolRoute slug="gewerbe-abmelden" />} />
              <Route path="/steuertermine-2027" element={<FreeToolRoute slug="steuertermine-2027" />} />
              <Route path="/kleinunternehmer-rechner" element={<FreeToolRoute slug="kleinunternehmer-rechner" />} />
              <Route path="/dauerfristverlaengerung" element={<FreeToolRoute slug="dauerfristverlaengerung" />} />
              <Route path="/steuernummer-umrechner" element={<FreeToolRoute slug="steuernummer-umrechner" />} />
              <Route path="/amazon-marken-freischaltung-widerspruch-generator" element={<FreeToolRoute slug="amazon-marken-freischaltung-widerspruch-generator" />} />
              <Route path="/amazon-transparency-seriennummer-widerspruch-generator" element={<FreeToolRoute slug="amazon-transparency-seriennummer-widerspruch-generator" />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          </TwoFactorGate>
          </AppErrorBoundary>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
