import { useNavigate, useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Edit, UserX } from "lucide-react";
import { useGuarantorContext } from "@/context/GuarantorContext.jsx";
import StatusBadge from "@/components/StatusBadge.jsx";
import { toast } from "sonner";

const ViewGuarantor = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { guarantors, updateGuarantor } = useGuarantorContext();
  const guarantor = guarantors.find((g) => g.id === id);

  if (!guarantor) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Guarantor Not Found</h2>
          <Button onClick={() => navigate("/guarantors")}>Back to Guarantors</Button>
        </div>
      </Layout>
    );
  }

  const handleInactivate = () => {
    updateGuarantor({
      ...guarantor,
      status: guarantor.status === "active" ? "inactive" : "active"
    });
    toast.success(
      `Guarantor ${guarantor.status === "active" ? "inactivated" : "activated"} successfully!`
    );
    navigate("/guarantors");
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/guarantors")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Guarantor Details</h1>
              <p className="text-muted-foreground mt-1">View guarantor information</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to={`/guarantors/edit/${guarantor.id}`}>
              <Button className="gap-2">
                <Edit className="h-4 w-4" />
                Edit Guarantor
              </Button>
            </Link>
            <Button variant="destructive" className="gap-2" onClick={handleInactivate}>
              <UserX className="h-4 w-4" />
              {guarantor.status === "active" ? "Inactivate" : "Activate"} Guarantor
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Personal Information</CardTitle>
                <StatusBadge status={guarantor.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Full Name</Label>
                  <Value>{guarantor.fullName}</Value>
                </div>
                <div>
                  <Label>Guarantor ID</Label>
                  <Value>{guarantor.id}</Value>
                </div>
                <div>
                  <Label>NIC/Passport Number</Label>
                  <Value>{guarantor.nicPassport}</Value>
                </div>
                <div>
                  <Label>Date of Birth</Label>
                  <Value>{new Date(guarantor.dateOfBirth).toLocaleDateString()}</Value>
                </div>
                <div>
                  <Label>Customer Name</Label>
                  <Value>{guarantor.customerName}</Value>
                </div>
                <div>
                  <Label>Relationship to Customer</Label>
                  <Value>{guarantor.relationship}</Value>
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
                {guarantor.profileImage ? (
                  <img
                    src={guarantor.profileImage}
                    alt="Profile"
                    className="w-24 h-24 rounded-full mx-auto object-cover"
                  />
                ) : (
                  <div className="w-24 h-24 bg-muted rounded-full mx-auto"></div>
                )}
              </div>
              <div className="p-4 border rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-2">Signature</p>
                {guarantor.signature ? (
                  <img
                    src={guarantor.signature}
                    alt="Signature"
                    className="w-full h-16 rounded object-contain mx-auto"
                  />
                ) : (
                  <div className="w-full h-16 bg-muted rounded"></div>
                )}
              </div>
              <div className="p-4 border rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-2">NIC Document</p>
                {guarantor.nicImage ? (
                  <img
                    src={guarantor.nicImage}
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
                <Value>{guarantor.address}</Value>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Phone</Label>
                  <Value>{guarantor.phone}</Value>
                </div>
                <div>
                  <Label>Email</Label>
                  <Value>{guarantor.email}</Value>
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
                  <Value>{guarantor.occupation}</Value>
                </div>
                <div>
                  <Label>Income</Label>
                  <Value>{guarantor.income}</Value>
                </div>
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

const Value = ({ children }) => (
  <p className="text-base text-foreground">{children}</p>
);

export default ViewGuarantor;
