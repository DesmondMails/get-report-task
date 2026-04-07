import { Routes, Route, Navigate } from 'react-router-dom';
import { TransactionsListPage } from '../../pages/TransactionsListPage';
import { TransactionDetailPage } from '../../pages/TransactionDetailPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<TransactionsListPage />} />
      <Route path="/transaction/:id" element={<TransactionDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
