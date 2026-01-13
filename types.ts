export enum AppMode {
  PERSONAL = 'PERSONAL',
  MERCHANT = 'MERCHANT'
}

export type SubViewType = 'DASHBOARD' | 'TRANSFER' | 'WEALTH' | 'BILLPAY' | 'DIGITAL_CREDIT_DETAIL';

export interface Transaction {
  id: string;
  date: string; // ISO String
  description: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  category?: 'TRANSFER' | 'BILL_PAY' | 'QR' | 'INVESTMENT' | 'DIGITAL_CREDIT_REPAY';
  source?: 'SAVINGS' | 'DIGITAL_CREDIT'; // Track where money came from
}

export interface Account {
  accountNumber: string;
  type: 'SAVINGS' | 'CURRENT' | 'FD';
  balance: number;
  currency: string;
}

export interface DigitalCreditAccount {
  limit: number;
  used: number;
  dueDate: string;
  isEnabled: boolean;
}

export interface Biller {
  id: string;
  name: string;
  category: 'TELECOM' | 'UTILITY' | 'INSURANCE' | 'INTERNET';
  logo?: string;
}

export interface DeviceSignature {
  uuid: string;
  userAgent: string;
  timestamp: number;
}