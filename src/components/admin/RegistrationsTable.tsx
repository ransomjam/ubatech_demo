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
import { Search, Eye } from "lucide-react";

// Mock data - will be replaced with Supabase data
const mockRegistrations = [
  {
    id: "1",
    full_name: "John Doe",
    email: "john@example.com",
    phone: "+256700000001",
    age: 16,
    education_level: "O-Level",
    program: "Web Development Bootcamp",
    created_at: "2024-01-15T10:30:00Z",
    payment_status: "completed",
  },
  {
    id: "2",
    full_name: "Jane Smith",
    email: "jane@example.com",
    phone: "+256700000002",
    age: 17,
    education_level: "A-Level",
    program: "Mobile App Development",
    created_at: "2024-01-16T14:20:00Z",
    payment_status: "pending",
  },
];

const RegistrationsTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [registrations] = useState(mockRegistrations);

  const filteredRegistrations = registrations.filter(
    (reg) =>
      reg.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.phone.includes(searchTerm)
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20";
      case "failed":
        return "bg-red-500/10 text-red-500 hover:bg-red-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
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

  return (
    <Card className="p-6">
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Program</TableHead>
              <TableHead>Age/Education</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRegistrations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No registrations found
                </TableCell>
              </TableRow>
            ) : (
              filteredRegistrations.map((registration) => (
                <TableRow key={registration.id}>
                  <TableCell className="font-medium">{registration.full_name}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm">{registration.email}</div>
                      <div className="text-xs text-muted-foreground">{registration.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell>{registration.program}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm">{registration.age} years</div>
                      <div className="text-xs text-muted-foreground">
                        {registration.education_level}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(registration.created_at)}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(registration.payment_status)}>
                      {registration.payment_status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 text-sm text-muted-foreground">
        Showing {filteredRegistrations.length} of {registrations.length} registrations
      </div>
    </Card>
  );
};

export default RegistrationsTable;
