export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface MethodItem {
  title: string;
  items: string[];
}

export enum FormRequestType {
  REZEPT = "Rezeptbestellung",
  UEBERWEISUNG = "Überweisungen",
  SONSTIGE = "Sonstige Anfrage"
}

export interface FormData {
  name: string;
  email: string;
  phone: string;
  requestType: FormRequestType;
  message: string;
  consent: boolean;
}