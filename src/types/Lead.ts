export interface Lead {
  name: string;
  email: string;
  phone: string;
  company: string;
  source: string;
  status: "new" | "contacted" | "qualified" | "lost";
  assignedTo: string;
}
