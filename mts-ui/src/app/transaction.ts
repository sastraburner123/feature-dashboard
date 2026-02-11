export interface Transaction {
  id: string;
  fromAccountId: number;
  toAccountId: number;
  amount: number;
  status: string;
  failureReason: string | null;
  createdOn: string;
}
