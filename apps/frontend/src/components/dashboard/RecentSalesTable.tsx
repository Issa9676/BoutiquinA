import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader } from '../ui/Card';
import { Table, TableHead, TableBody, TableRow, TableCell } from '../ui/Table';
import { StatusBadge } from '../ui/StatusBadge';
import { Sale } from '../../types/sale';
import { formatCurrency } from '../../lib/formatCurrency';

interface RecentSalesTableProps {
  sales: Sale[];
}

export const RecentSalesTable: React.FC<RecentSalesTableProps> = ({ sales }) => {
  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader
        title="Dernières ventes"
        subtitle="Historique des dernières transactions en magasin"
        action={
          <Link
            to="/ventes"
            className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline transition-all"
          >
            Voir toutes les ventes
          </Link>
        }
      />

      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell isHeader>N°</TableCell>
              <TableCell isHeader>Référence</TableCell>
              <TableCell isHeader>Client</TableCell>
              <TableCell isHeader>Produits</TableCell>
              <TableCell isHeader>Total</TableCell>
              <TableCell isHeader>Paiement</TableCell>
              <TableCell isHeader>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sales.map((sale, idx) => (
              <TableRow key={sale.id}>
                <TableCell className="font-semibold text-slate-400">{idx + 1}</TableCell>
                <TableCell className="font-bold text-blue-600">{sale.reference}</TableCell>
                <TableCell className="font-semibold text-slate-800">{sale.clientName}</TableCell>
                <TableCell className="max-w-[180px] truncate text-slate-600">{sale.itemsSummary}</TableCell>
                <TableCell className="font-extrabold text-slate-900">
                  {formatCurrency(sale.totalAmount)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={sale.paymentMode} />
                </TableCell>
                <TableCell className="text-slate-500 whitespace-nowrap">
                  {sale.date} <span className="text-[10px] text-slate-400">{sale.time}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};
