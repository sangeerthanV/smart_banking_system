import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Eye, Edit, UserX } from "lucide-react";
import { useGuarantorContext } from "@/context/GuarantorContext.jsx";
import StatusBadge from "@/components/StatusBadge.jsx";
import { toast } from "sonner";

const GuarantorList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { guarantors, updateGuarantor } = useGuarantorContext();

  const filteredGuarantors = guarantors.filter((guarantor) => {
    const matchesSearch = guarantor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guarantor.nicPassport.includes(searchTerm) ||
      guarantor.id.includes(searchTerm) ||
      guarantor.customerName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || guarantor.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleInactivate = (id, name) => {
    const guarantor = guarantors.find(g => g.id === id);
    if (guarantor) {
      updateGuarantor({
        ...guarantor,
        status: guarantor.status === "active" ? "inactive" : "active"
      });
      toast.success(`Guarantor ${name} status updated`);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Guarantor Management</h1>
            <p className="text-muted-foreground mt-1">Manage all guarantor profiles and information</p>
          </div>
          <Link to="/guarantors/add">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Guarantor
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Search Guarantors</CardTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by Name, NIC, Customer Name, or Guarantor ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>NIC</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Relationship</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredGuarantors.map((guarantor) => (
                  <TableRow key={guarantor.id}>
                    <TableCell className="font-medium">{guarantor.id}</TableCell>
                    <TableCell>{guarantor.fullName}</TableCell>
                    <TableCell>{guarantor.nicPassport}</TableCell>
                    <TableCell>{guarantor.customerName}</TableCell>
                    <TableCell>{guarantor.relationship}</TableCell>
                    <TableCell>{guarantor.phone}</TableCell>
                    <TableCell>
                      <StatusBadge status={guarantor.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Link to={`/guarantors/view/${guarantor.id}`}>
                          <Button variant="ghost" size="icon" title="View">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Link to={`/guarantors/edit/${guarantor.id}`}>
                          <Button variant="ghost" size="icon" title="Edit">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="icon"
                          title={guarantor.status === "active" ? "Inactivate" : "Activate"}
                          onClick={() => handleInactivate(guarantor.id, guarantor.fullName)}
                        >
                          <UserX className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredGuarantors.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No guarantors found matching your search.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default GuarantorList;
