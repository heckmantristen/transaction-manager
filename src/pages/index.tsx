import DefaultLayout from '@/layouts/default'
import TransactionsTable from '@/components/TransactionsTable';
import { TransactionsProvider } from '@/context/TransactionsContext';

export default function IndexPage() {
  return (
    <DefaultLayout>
      <TransactionsProvider>
        <h1 className="mb-4 text-2xl">Transactions</h1>
        <TransactionsTable />
      </TransactionsProvider>
    </DefaultLayout>
  )
}
