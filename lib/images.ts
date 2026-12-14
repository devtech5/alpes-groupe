// Images importées statiquement : Next.js les copie avec un nom versionné
// (cache longue durée) et gère le préfixe de publication (basePath).
import alpesMark from "@/assets/img/alpes-mark.svg";
import tapisCleanLogo from "@/assets/img/tapis-clean-logo.webp";
import agNettoyageLogo from "@/assets/img/ag-nettoyage-logo.webp";
import finDeChantierMark from "@/assets/img/fin-de-chantier-mark.svg";
import tapisMotif from "@/assets/img/tapis-motif.svg";

export const IMG = {
  alpesMark: alpesMark.src,
  tapisCleanLogo: tapisCleanLogo.src,
  agNettoyageLogo: agNettoyageLogo.src,
  finDeChantierMark: finDeChantierMark.src,
  tapisMotif: tapisMotif.src,
} as const;

export const POLE_LOGO = {
  "tapis-clean": IMG.tapisCleanLogo,
  "ag-nettoyage": IMG.agNettoyageLogo,
  "fin-de-chantier": IMG.finDeChantierMark,
} as const;
