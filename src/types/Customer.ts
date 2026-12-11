export interface Customer {
  name: string;
  email: string;
  phone: string;
  company: string;
  status: "active" | "inactive";
  convertedFrom: string;
}
