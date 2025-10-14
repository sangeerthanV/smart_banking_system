import { useNavigate, useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Edit, UserX } from "lucide-react";
import { useCustomerContext } from "@/context/CustomerContext.jsx";
import StatusBadge from "@/components/StatusBadge.jsx";
import { toast } from "sonner";

const ViewCustomer = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { customers, updateCustomer } = useCustomerContext();

  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Customer Not Found</h2>
          <Button onClick={() => navigate("/customers")}>Back to Customers</Button>
        </div>
      </Layout>
    );
  }

  const handleInactivate = () => {
    updateCustomer({
      ...customer,
      status: customer.status === "active" ? "inactive" : "active",
    });
    toast.success(
      `Customer ${customer.status === "active" ? "inactivated" : "activated"} successfully!`
    );
    navigate("/customers");
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/customers")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Customer Details</h1>
              <p className="text-muted-foreground mt-1">View customer information</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to={`/customers/edit/${customer.id}`}>
              <Button className="gap-2">
                <Edit className="h-4 w-4" />
                Edit Customer
              </Button>
            </Link>
            <Button variant="destructive" className="gap-2" onClick={handleInactivate}>
              <UserX className="h-4 w-4" />
              {customer.status === "active" ? "Inactivate" : "Activate"} Customer
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Personal Information</CardTitle>
                <StatusBadge status={customer.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Full Name</Label>
                  <Value>{customer.fullName}</Value>
                </div>
                <div>
                  <Label>Customer ID</Label>
                  <Value>{customer.id}</Value>
                </div>
                <div>
                  <Label>NIC/Passport Number</Label>
                  <Value>{customer.nicPassport}</Value>
                </div>
                <div>
                  <Label>Date of Birth</Label>
                  <Value>{new Date(customer.dateOfBirth).toLocaleDateString()}</Value>
                </div>
                <div>
                  <Label>Gender</Label>
                  <Value className="capitalize">{customer.gender}</Value>
                </div>
                <div>
                  <Label>Marital Status</Label>
                  <Value>{customer.maritalStatus}</Value>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-4 border rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-2">Profile Image</p>
                {customer.profileImage ? (
                  <img
                    src={customer.profileImage}
                    alt="Profile"
                    className="w-24 h-24 rounded-full mx-auto object-cover"
                  />
                ) : (
                  <div className="w-24 h-24 bg-muted rounded-full mx-auto"></div>
                )}
              </div>
              <div className="p-4 border rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-2">Signature</p>
                {customer.signature ? (
                  <img
                    src={customer.signature}
                    alt="Signature"
                    className="w-full h-16 rounded object-contain mx-auto"
                  />
                ) : (
                  <div className="w-full h-16 bg-muted rounded"></div>
                )}
              </div>
              <div className="p-4 border rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-2">NIC Document</p>
                {customer.nicImage ? (
                  <img
                    src={customer.nicImage}
                    alt="NIC"
                    className="w-full h-20 rounded object-contain mx-auto"
                  />
                ) : (
                  <div className="w-full h-20 bg-muted rounded"></div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Address</Label>
                <Value>{customer.address}</Value>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Phone</Label>
                  <Value>{customer.phone}</Value>
                </div>
                <div>
                  <Label>Email</Label>
                  <Value>{customer.email}</Value>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Employment Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Occupation</Label>
                  <Value>{customer.occupation}</Value>
                </div>
                <div>
                  <Label>Income</Label>
                  <Value>{customer.income}</Value>
                </div>
              </div>
              <div>
                <Label>Employer</Label>
                <Value>{customer.employer}</Value>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

const Label = ({ children }) => (
  <p className="text-sm font-medium text-muted-foreground mb-1">{children}</p>
);

const Value = ({ children, className = "" }) => (
  <p className={`text-base text-foreground ${className}`}>{children}</p>
);

export default ViewCustomer;
