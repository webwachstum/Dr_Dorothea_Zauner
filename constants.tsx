import { ServiceItem, MethodItem, FormRequestType } from './types';
import React from 'react';

export const DOCTOR_INFO = {
  name: "Dr. Dorothea Zauner",
  title: "Allgemeinmedizinerin, Fachärztin für Innere Medizin, Rheumatologie, Akupunktur",
  address: "Leonhardstrasse 54/1/7, 8010 Graz",
  phone: "0676 / 64 17 416",
  email: "akupunktur@live.at"
};

export const SERVICES: ServiceItem[] = [
  {
    title: "Rheumatische Beschwerden",
    description: "Abklärung und begleitende Behandlung von Rückenschmerzen, Gelenksschmerzen, Muskelschmerzen, Ischias, Tennisellbogen.",
    icon: "Activity"
  },
  {
    title: "Chronische Schmerzen",
    description: "Behandlung von Schmerzen ohne fassbare körperliche Ursache, wie Fibromyalgie oder Somatisierungssyndrome.",
    icon: "SmilePlus"
  },
  {
    title: "Funktionsstörungen",
    description: "Begleitende Behandlung bei Reizdarmsyndrom oder funktionellen Herzbeschwerden.",
    icon: "HeartPulse"
  },
  {
    title: "Vegetative Beschwerden",
    description: "Hilfe bei Erschöpfungssyndrom, Unruhe, Nervosität, Depressionen und Schlafstörungen.",
    icon: "Moon"
  },
  {
    title: "Frauengesundheit",
    description: "Behandlung von Migräne, Regelbeschwerden, PMS, sowie Schwangerschaftsbegleitung und Geburtsvorbereitung.",
    icon: "Baby"
  },
  {
    title: "Raucherentwöhnung",
    description: "Unterstützung auf Ihrem Weg in ein rauchfreies Leben.",
    icon: "Wind"
  }
];

export const METHODS: MethodItem[] = [
  {
    title: "Diagnostik",
    items: [
      "Ausführliches ärztliches Gespräch",
      "Körperliche Untersuchung",
      "Weiterführende Laboruntersuchungen",
      "Bildgebende Untersuchungen (nach Notwendigkeit)",
      "Manuelle Diagnostik"
    ]
  },
  {
    title: "Traditionelle Chinesische Medizin (TCM)",
    items: [
      "Klassische Nadelakupunktur",
      "Laserakupunktur",
      "Elektroakupunktur",
      "Moxibustion",
      "Ohrakupunktur & Dauernadeln",
      "Akutaping"
    ]
  },
  {
    title: "Beratung",
    items: [
      "Unterstützende Ernährungsberatung",
      "Lebenspflege (Yang Sheng)",
      "Ausführliche Zeit für Ihre Anliegen"
    ]
  }
];

export const REQUEST_TYPES = [
  { value: FormRequestType.REZEPT, label: "Rezeptbestellung" },
  { value: FormRequestType.UEBERWEISUNG, label: "Überweisung anfordern" },
  { value: FormRequestType.SONSTIGE, label: "Sonstige Anfrage / Termin" },
];