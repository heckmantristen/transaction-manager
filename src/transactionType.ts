/**
 * Transaction data interface
 */
export interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number;
  status: string;
}