import { publicAssetUrl } from "@/lib/assets";
import { interleaveByGroup } from "@/lib/interleave";
import logo1 from "@/assets/software/logo-maiia.ico.asset.json";
import logo2 from "@/assets/software/logo-keldoc.png.asset.json";
import logo3 from "@/assets/software/logo-clickdoc.png.asset.json";
import logo4 from "@/assets/software/logo-samedi.svg.asset.json";
import logo5 from "@/assets/software/logo-doctena.png.asset.json";
import logo6 from "@/assets/software/logo-jameda.ico.asset.json";
import logo7 from "@/assets/software/logo-top-doctors.svg.asset.json";
import logo8 from "@/assets/software/logo-doctify.ico.asset.json";
import logo9 from "@/assets/software/logo-weda.svg.asset.json";
import logo10 from "@/assets/software/logo-hellodoc.png.asset.json";
import logo11 from "@/assets/software/logo-medistory.png.asset.json";
import logo12 from "@/assets/software/logo-axisante.png.asset.json";
import logo13 from "@/assets/software/logo-zocdoc.ico.asset.json";
import logo14 from "@/assets/software/logo-epic.png.asset.json";
import logo15 from "@/assets/software/logo-oracle-health.png.asset.json";
import logo16 from "@/assets/software/logo-athenahealth.png.asset.json";
import logo17 from "@/assets/software/logo-eclinicalworks.png.asset.json";
import logo18 from "@/assets/software/logo-nextgen-healthcare.svg.asset.json";
import logo19 from "@/assets/software/logo-advancedmd.png.asset.json";
import logo20 from "@/assets/software/logo-tebra.svg.asset.json";
import logo21 from "@/assets/software/logo-modmed.png.asset.json";
import logo22 from "@/assets/software/logo-practice-fusion.svg.asset.json";
import logo23 from "@/assets/software/logo-rxnt.png.asset.json";
import logo24 from "@/assets/software/logo-simplepractice.png.asset.json";
import logo25 from "@/assets/software/logo-therapynotes.ico.asset.json";
import logo26 from "@/assets/software/logo-hotdoc.png.asset.json";
import logo27 from "@/assets/software/logo-healthengine.ico.asset.json";
import logo28 from "@/assets/software/logo-cliniko.png.asset.json";
import logo29 from "@/assets/software/logo-halaxy.svg.asset.json";
import logo30 from "@/assets/software/logo-nookal.png.asset.json";
import logo31 from "@/assets/software/logo-zanda.png.asset.json";
import logo32 from "@/assets/software/logo-pabau.svg.asset.json";
import logo33 from "@/assets/software/logo-semble.svg.asset.json";
import logo34 from "@/assets/software/logo-accurx.svg.asset.json";
import logo35 from "@/assets/software/logo-patient-access.svg.asset.json";
import logo36 from "@/assets/software/logo-practo.ico.asset.json";
import logo37 from "@/assets/software/logo-tata-1mg.jpg.asset.json";
import logo38 from "@/assets/software/logo-docquity.svg.asset.json";
import logo39 from "@/assets/software/logo-halodoc.png.asset.json";
import logo40 from "@/assets/software/logo-alodokter.ico.asset.json";
import logo41 from "@/assets/software/logo-doctor-anywhere.png.asset.json";
import logo42 from "@/assets/software/logo-kakao-healthcare.png.asset.json";
import logo44 from "@/assets/software/logo-carepatron.svg.asset.json";
import logo45 from "@/assets/software/logo-healthie.svg.asset.json";
import logo46 from "@/assets/software/logo-jane-app.ico.asset.json";
import logo47 from "@/assets/software/logo-elation-health.png.asset.json";
import logo48 from "@/assets/software/logo-drchrono.png.asset.json";
import logo49 from "@/assets/software/logo-openmrs.png.asset.json";
import logo50 from "@/assets/software/logo-bahmni.webp.asset.json";

// Vendor identifiers from the supplied shortlist, not confirmed integrations.
export const softwareBrands = [
  { name: "Maiia", countryCode: "FR", website: "https://www.maiia.com", logo: publicAssetUrl(logo1), source: "https://www.maiia.com/favicon.ico" },
  { name: "KelDoc", countryCode: "FR", website: "https://www.keldoc.com", logo: publicAssetUrl(logo2), source: "https://www.keldoc.com/assets/icons/apple-touch-icon.png" },
  { name: "CLICKDOC", countryCode: "DE", website: "https://www.clickdoc.com", logo: publicAssetUrl(logo3), source: "https://www.google.com/s2/favicons?domain=clickdoc.fr&sz=128" },
  { name: "samedi", countryCode: "DE", website: "https://www.samedi.com", logo: publicAssetUrl(logo4), source: "https://www.samedi.com/dist/img/samedi-logo.svg" },
  { name: "Doctena", countryCode: "LU", website: "https://www.doctena.com", logo: publicAssetUrl(logo5), source: "https://www.google.com/s2/favicons?domain=www.doctena.com&sz=128" },
  { name: "jameda", countryCode: "DE", website: "https://www.jameda.de", logo: publicAssetUrl(logo6), source: "https://www.jameda.de/favicon.ico" },
  { name: "Top Doctors", countryCode: "ES", website: "https://www.topdoctors.com", logo: publicAssetUrl(logo7), source: "https://www.topdoctorsgroup.com/wp-content/uploads/2025/06/logo-1.svg" },
  { name: "Doctify", countryCode: "GB", website: "https://www.doctify.com", logo: publicAssetUrl(logo8), source: "https://www.doctify.com/favicon.ico" },
  { name: "Weda", countryCode: "FR", website: "https://www.weda.fr", logo: publicAssetUrl(logo9), source: "https://weda.fr/wp-content/uploads/2025/07/logo-weda.svg" },
  { name: "HelloDoc", countryCode: "FR", website: "https://www.cgm.com/fra_fr/tous-nos-produits/logiciels-metiers/produit/hellodoc.html", logo: publicAssetUrl(logo10), source: "https://www.google.com/s2/favicons?domain=cgm.com&sz=128" },
  { name: "MediStory", countryCode: "FR", website: "https://www.medistory.com", logo: publicAssetUrl(logo11), source: "https://medistory.com/wp-content/uploads/2025/07/logo-medistory-rose.png" },
  { name: "AxiSanté", countryCode: "FR", website: "https://www.cgm.com/fra_fr/tous-nos-produits/logiciels-metiers/produit/axisante.html", logo: publicAssetUrl(logo12), source: "https://www.google.com/s2/favicons?domain=cgm.com&sz=128" },
  { name: "Zocdoc", countryCode: "US", website: "https://www.zocdoc.com", logo: publicAssetUrl(logo13), source: "https://www.zocdoc.com/favicon.ico" },
  { name: "Epic", countryCode: "US", website: "https://www.epic.com", logo: publicAssetUrl(logo14), source: "https://media.epic.com/epicdotcom/site/images/header/site-logo.png" },
  { name: "Oracle Health", countryCode: "US", website: "https://www.oracle.com/health", logo: publicAssetUrl(logo15), source: "https://www.google.com/s2/favicons?domain=oracle.com&sz=128" },
  { name: "athenahealth", countryCode: "US", website: "https://www.athenahealth.com", logo: publicAssetUrl(logo16), source: "https://www.google.com/s2/favicons?domain=www.athenahealth.com&sz=128" },
  { name: "eClinicalWorks", countryCode: "US", website: "https://www.eclinicalworks.com", logo: publicAssetUrl(logo17), source: "https://www.eclinicalworks.com/wp-content/uploads/2014/08/main-logo.png" },
  { name: "NextGen Healthcare", countryCode: "US", website: "https://www.nextgen.com", logo: publicAssetUrl(logo18), source: "https://nextgen.widen.net/content/vsqtemzc0f/svg/NG_Logo_Final_RGB_New.svg" },
  { name: "AdvancedMD", countryCode: "US", website: "https://www.advancedmd.com", logo: publicAssetUrl(logo19), source: "https://www.google.com/s2/favicons?domain=www.advancedmd.com&sz=128" },
  { name: "Tebra", countryCode: "US", website: "https://www.tebra.com", logo: publicAssetUrl(logo20), source: "https://www.tebra.com/tebranew/_next/static/media/logo-header.6143dd1e.svg" },
  { name: "ModMed", countryCode: "US", website: "https://www.modmed.com", logo: publicAssetUrl(logo21), source: "https://www.google.com/s2/favicons?domain=www.modmed.com&sz=128" },
  { name: "Practice Fusion", countryCode: "US", website: "https://www.practicefusion.com", logo: publicAssetUrl(logo22), source: "https://www.practicefusion.com/assets/images/practice-fusion-logo.svg" },
  { name: "RXNT", countryCode: "US", website: "https://www.rxnt.com", logo: publicAssetUrl(logo23), source: "https://www.google.com/s2/favicons?domain=www.rxnt.com&sz=128" },
  { name: "SimplePractice", countryCode: "US", website: "https://www.simplepractice.com", logo: publicAssetUrl(logo24), source: "https://cdn.builder.io/api/v1/image/assets%2Fc1dd4445883e49dcb7e2794dbacad44e%2F3a724facad07450ba5293db0507cc529" },
  { name: "TherapyNotes", countryCode: "US", website: "https://www.therapynotes.com", logo: publicAssetUrl(logo25), source: "https://www.therapynotes.com/static/favicon.ico?v=2" },
  { name: "HotDoc", countryCode: "AU", website: "https://www.hotdoc.com.au", logo: publicAssetUrl(logo26), source: "https://cdn.hotdoc.com.au/bookings/dist/assets/favicons/apple-touch-icon-57x57.png" },
  { name: "Healthengine", countryCode: "AU", website: "https://healthengine.com.au", logo: publicAssetUrl(logo27), source: "https://healthengine.com.au/favicon.ico" },
  { name: "Cliniko", countryCode: "AU", website: "https://www.cliniko.com", logo: publicAssetUrl(logo28), source: "https://www.cliniko.com/static/apple-icon-180x180-4251d831020e01e4b2820e2e122dc402.png" },
  { name: "Halaxy", countryCode: "AU", website: "https://www.halaxy.com", logo: publicAssetUrl(logo29), source: "https://cdn.halaxy.com/h/images/Logo_RGB_Positive.svg" },
  { name: "Nookal", countryCode: "AU", website: "https://www.nookal.com", logo: publicAssetUrl(logo30), source: "https://www.google.com/s2/favicons?domain=nookal.com&sz=128" },
  { name: "Zanda", countryCode: "AU", website: "https://zandahealth.com", logo: publicAssetUrl(logo31), source: "https://www.google.com/s2/favicons?domain=zandahealth.com&sz=128" },
  { name: "Pabau", countryCode: "GB", website: "https://pabau.com", logo: publicAssetUrl(logo32), source: "https://pabau.com/wp-content/uploads/2022/05/logo-final.svg" },
  { name: "Semble", countryCode: "GB", website: "https://www.semble.io", logo: publicAssetUrl(logo33), source: "https://cdn.prod.website-files.com/6908df8439f61caca2d5f511/690a201f05e80e0b92596c70_SembleLogo.svg" },
  { name: "Accurx", countryCode: "GB", website: "https://www.accurx.com", logo: publicAssetUrl(logo34), source: "https://cdn.prod.website-files.com/5f6986b75721064d3306c76a/627d85f54709d64d4ee066e7_Frame%20323.svg" },
  { name: "Patient Access", countryCode: "GB", website: "https://www.patientaccess.com", logo: publicAssetUrl(logo35), source: "https://pa-dot-com-assets-2-ggf5anfvf4hdgvb8.a01.azurefd.net/images/logo-pipa.svg" },
  { name: "Practo", countryCode: "IN", website: "https://www.practo.com", logo: publicAssetUrl(logo36), source: "https://www.practo.com/favicon.ico" },
  { name: "Tata 1mg", countryCode: "IN", website: "https://www.1mg.com", logo: publicAssetUrl(logo37), source: "https://www.google.com/s2/favicons?domain=www.1mg.com&sz=128" },
  { name: "Docquity", countryCode: "SG", website: "https://docquity.com", logo: publicAssetUrl(logo38), source: "https://docquity.com/images/brand/docquity-logo-black.svg" },
  { name: "Halodoc", countryCode: "ID", website: "https://www.halodoc.com", logo: publicAssetUrl(logo39), source: "https://www.google.com/s2/favicons?domain=halodoc.com&sz=128" },
  { name: "Alodokter", countryCode: "ID", website: "https://www.alodokter.com", logo: publicAssetUrl(logo40), source: "https://www.alodokter.com/assets/favicon-73b49b1e9302b388560f5836153dcf6a1ec42c607c96fc65d5b29e773c85374a.ico" },
  { name: "Doctor Anywhere", countryCode: "SG", website: "https://doctoranywhere.com", logo: publicAssetUrl(logo41), source: "https://doctoranywhere.com/wp-content/themes/doctoranywhere/favicon-32x32.png" },
  { name: "Kakao Healthcare", countryCode: "KR", website: "https://www.kakaohealthcare.com", logo: publicAssetUrl(logo42), source: "https://cdn.imweb.me/thumbnail/20260421/b1f6d8aa6e3a7.png" },
  { name: "WeDoctor", countryCode: "CN", website: "https://www.wedoctor.com", logo: undefined, source: "" },
  { name: "Carepatron", countryCode: "NZ", website: "https://www.carepatron.com", logo: publicAssetUrl(logo44), source: "https://www.carepatron.com/images/logo-wordmark.svg" },
  { name: "Healthie", countryCode: "US", website: "https://www.gethealthie.com", logo: publicAssetUrl(logo45), source: "https://cdn.prod.website-files.com/65a5297de1b7fe80c0727d5e/65a655cfe0e919d7d7ced561_icon-healthie.svg" },
  { name: "Jane App", countryCode: "CA", website: "https://jane.app", logo: publicAssetUrl(logo46), source: "https://jane.app/favicon.ico" },
  { name: "Elation Health", countryCode: "US", website: "https://www.elationhealth.com", logo: publicAssetUrl(logo47), source: "https://www.google.com/s2/favicons?domain=www.elationhealth.com&sz=128" },
  { name: "DrChrono", countryCode: "US", website: "https://www.drchrono.com", logo: publicAssetUrl(logo48), source: "https://www.google.com/s2/favicons?domain=www.drchrono.com&sz=128" },
  { name: "OpenMRS", countryCode: "US", website: "https://openmrs.org", logo: publicAssetUrl(logo49), source: "https://i0.wp.com/openmrs.org/wp-content/uploads/2025/07/OpenMRS-logo-transparent-1.png?fit=1200%2C304&ssl=1" },
  { name: "Bahmni", countryCode: "IN", website: "https://www.bahmni.org", logo: publicAssetUrl(logo50), source: "https://images.squarespace-cdn.com/content/v1/54358a40e4b0d0810faf80c2/1449227490774-VM0J81B5NXHRUIGXPF5H/Bahmni+logo+black+font.png?format=1500w" },
] as const;

/**
 * Logo strip display mode.
 * onlyConnected: when true, the strip shows only software with a confirmed,
 * working connection, under the "Compatible avec" label. connectedIds is
 * empty today — no vendor connection is confirmed yet.
 */
export const softwareDisplay = {
  onlyConnected: false,
  connectedIds: [] as string[], // brand `name` values with a confirmed connection
};

/**
 * Homepage strip order: vendors are mixed so the scrolling strip shows many
 * countries in a row, and two vendors from the same country never sit together.
 */
export function softwareBannerBrands() {
  // "Compatible avec" mode: only software with a confirmed, working connection.
  const brands = softwareDisplay.onlyConnected
    ? softwareBrands.filter((brand) => softwareDisplay.connectedIds.includes(brand.name))
    : softwareBrands;
  return interleaveByGroup(brands, (brand) => brand.countryCode);
}
