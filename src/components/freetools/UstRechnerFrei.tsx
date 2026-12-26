import { UstKurzrechner } from "./UstKurzrechner";
import { UST_STAND } from "@/lib/ustRechnung";

/** Freier Teil von /tools/ust-rechner: Rechner plus sichtbarer Stand und Autor. */
export default function UstRechnerFrei() {
  return (
    <>
      <UstKurzrechner />
      <p className="mt-3 text-sm text-muted-foreground">
        Stand: <time dateTime="2026-12-25">{UST_STAND}</time> · Autor und verantwortlich:{" "}
        <a href="https://sonnibuttke.com/" className="text-accent-blue hover:underline">
          Sonni Buttke
        </a>
        , Gründer von GründerX
      </p>
    </>
  );
}
