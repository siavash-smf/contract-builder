import { ContractData } from './types';

export const INITIAL_DATA: ContractData = {
  contractDate: '1403/01/01',
  
  consultantName: '',
  consultantId: '',
  consultantAddress: '',

  clientName: '',
  clientId: '',
  clientAddress: '',

  service1: 'طراحی و پیاده‌سازی مدل‌های یادگیری ماشین',
  service2: 'مشاوره در استقرار زیرساخت‌های پردازش داده',
  service3: 'آموزش تیم فنی کارفرما برای کار با ابزارهای AI',
  service4: '',

  startDate: '1403/01/10',
  endDate: '1403/06/10',
  
  phase1Title: 'سند نیازمندی‌ها (SRS)',
  phase1Date: '1403/02/01',
  
  phase2Title: 'نسخه دمو مدل (MVP)',
  phase2Date: '1403/04/01',
  
  finalPhaseTitle: 'تحویل نهایی و استقرار',
  finalPhaseDate: '1403/06/01',

  totalAmount: '1,000,000,000',
  prepaymentAmount: '30%',
  step1Amount: '30%',
  step1Trigger: 'تایید سند نیازمندی‌ها',
  finalPaymentAmount: '40%',
  finalPaymentDays: '15',

  accuracyRate: '85٪',
  ndaDuration: '5',
  terminationNoticeDays: '14',
  arbitrator: 'داور مرضی‌الطرفین منتخب اتحادیه',
};
