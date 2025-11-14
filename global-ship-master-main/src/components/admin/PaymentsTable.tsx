import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Download } from "lucide-react";

// Mock data - will be replaced with Supabase data
const mockPayments = [
  {
    id: "1",
    student_name: "John Doe",
    email: "john@example.com",
    amount: 500000,
    currency: "UGX",
    payment_method: "Mobile Money",
    status: "completed",
    transaction_id: "TXN123456789",
    created_at: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    student_name: "Jane Smith",
    email: "jane@example.com",
    amount: 1500000,
    currency: "UGX",
    payment_method: "Bank Transfer",
    status: "pending",
    transaction_id: "TXN987654321",
    created_at: "2024-01-16T14:20:00Z",
  },
];

const PaymentsTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [payments] = useState(mockPayments);

  const filteredPayments = payments.filter(
    (payment) =>
      payment.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.transaction_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20";
      case "failed":
        return "bg-red-500/10 text-red-500 hover:bg-red-500/20";
      case "refunded":
        return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const formatAmount = (amount: number, currency: string) => {
    return `${currency} ${amount.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const calculateTotal = () => {
    return filteredPayments
      .filter((p) => p.status === "completed")
      .reduce((sum, payment) => sum + payment.amount, 0);
  };

  return (
    <Card className="p-6">
      <div className="mb-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by name, email, or transaction ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="w-full sm:w-auto">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total Revenue</p>
          <p className="text-2xl font-bold text-foreground">
            UGX {calculateTotal().toLocaleString()}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold text-green-500">
            {payments.filter((p) => p.status === "completed").length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-yellow-500">
            {payments.filter((p) => p.status === "pending").length}
          </p>
        </Card>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPayments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No payments found
                </TableCell>
              </TableRow>
            ) : (
              filteredPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{payment.student_name}</div>
                      <div className="text-xs text-muted-foreground">{payment.email}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{payment.transaction_id}</TableCell>
                  <TableCell className="font-semibold">
                    {formatAmount(payment.amount, payment.currency)}
                  </TableCell>
                  <TableCell>{payment.payment_method}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(payment.created_at)}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(payment.status)}>{payment.status}</Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 text-sm text-muted-foreground">
        Showing {filteredPayments.length} of {payments.length} payments
      </div>
    </Card>
  );
};

export default PaymentsTable;
