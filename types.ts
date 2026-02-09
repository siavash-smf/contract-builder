export interface ContractData {
  // General
  contractDate: string;
  
  // Consultant (Party A)
  consultantName: string;
  consultantId: string;
  consultantAddress: string;

  // Client (Party B)
  clientName: string;
  clientId: string;
  clientAddress: string;

  // Services (Article 2)
  service1: string;
  service2: string;
  service3: string;
  service4: string;

  // Timeline (Article 3)
  startDate: string;
  endDate: string;
  phase1Title: string;
  phase1Date: string;
  phase2Title: string;
  phase2Date: string;
  finalPhaseTitle: string;
  finalPhaseDate: string;

  // Payments (Article 4)
  totalAmount: string;
  prepaymentAmount: string;
  step1Amount: string;
  step1Trigger: string; // The deliverable that triggers payment
  finalPaymentAmount: string;
  finalPaymentDays: string;

  // Tech Specs (Article 5)
  accuracyRate: string; // e.g., 85%

  // Legal (Article 8, 9, 10)
  ndaDuration: string;
  terminationNoticeDays: string;
  arbitrator: string;
}
