export interface Deal {
  title: string;
  customerId: string;
  amount: number;
  stage: "proposal" | "negotiation" | "won" | "lost";
  expectedCloseDate: Date;
}


