import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader } from '../ui/Card';
import { Table, TableHead, TableBody, TableRow, TableCell } from '../ui/Table';
import { StatusBadge } from '../ui/StatusBadge';
import { Debt } from '../../types/debt';
import { formatCurrency } from '../../lib/formatCurrency';

interface ClientDebtsTableProps {
  debts: Debt[];
}

export const ClientDebtsTable: React.FC<ClientDebtsTableProps> = ({ debts }) => {
  return (
    <Card className="h-full flex flex-col justify-between">
      <CardHeader
        title="Dettes clients"
        subtitle="Suivi des créances en attente de règlement"
        action={
          <Link
            to="/dettes-credits"
            className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline transition-all"
          >
            Voir toutes les dettes
          </Link>
        }
      />

      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell isHeader>Client</TableCell>
              <TableCell isHeader>Montant dû</TableCell>
              <TableCell isHeader>Statut</TableCell>
              <TableCell isHeader>Dernier mouvement</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {debts.map((debt) => (
              <TableRow key={debt.id}>
                <TableCell className="font-bold text-slate-800">{debt.entityName}</TableCell>
                <TableCell className="font-extrabold text-rose-600">
                  {formatCurrency(debt.amountDue)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={debt.status} />
                </TableCell>
                <TableCell className="text-slate-500 text-[11px] max-w-[200px] truncate">
                  {debt.lastMovementDate}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};
