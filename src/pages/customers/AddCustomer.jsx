import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useCustomerContext } from "@/context/CustomerContext.jsx";

const AddCustomer = () => {
  const navigate = useNavigate();
  const { customers, addCustomer } = useCustomerContext();

  // Helper to generate next customer ID
  const getNextCustomerId = () => {
    if (customers.length === 0) return "C001";
    const ids = customers
      .map(c => c.id)
      .filter(id => /^C\d+$/.test(id))
      .map(id => parseInt(id.slice(1)));
    const maxId = ids.length ? Math.max(...ids) : 0;
    return `C${(maxId + 1).toString().padStart(3, "0")}`;
  };

  const [formData, setFormData] = useState({
    fullName: "",
    nicPassport: "",
    dateOfBirth: "",
    gender: "male",
    maritalStatus: "",
    address: "",
    phone: "",
    email: "",
    occupation: "",
    employer: "",
    income: "",
    profileImage: "",
    signature: "",
    nicImage: "",
  });

  const handleFileChange = (e, field) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, [field]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCustomer({
      id: getNextCustomerId(),
      status: "active",
      createdAt: new Date().toISOString(),
      ...formData,
      gender: formData.gender,
    });
    toast.success("Customer added successfully!");
    navigate("/customers");
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      nicPassport: "",
      dateOfBirth: "",
      gender: "male",
      maritalStatus: "",
      address: "",
      phone: "",
      email: "",
      occupation: "",
      employer: "",
      income: "",
      profileImage: "",
      signature: "",
      nicImage: "",
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/customers")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Add New Customer</h1>
            <p className="text-muted-foreground mt-1">Enter customer information below</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nicPassport">NIC/Passport Number</Label>
                    <Input
                      id="nicPassport"
                      value={formData.nicPassport}
                      onChange={(e) => setFormData({ ...formData, nicPassport: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label>Gender</Label>
                  <RadioGroup
                    value={formData.gender}
                    onValueChange={(value) => setFormData({ ...formData, gender: value })}
                    className="flex gap-4 mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male" className="font-normal">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female" className="font-normal">Female</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other" className="font-normal">Other</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="maritalStatus">Marital Status</Label>
                  <Input
                    id="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })}
                    placeholder="e.g., Single, Married, Divorced"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Employment Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="occupation">Occupation</Label>
                    <Input
                      id="occupation"
                      value={formData.occupation}
                      onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="income">Income</Label>
                    <Input
                      id="income"
                      value={formData.income}
                      onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                      placeholder="e.g., $80000"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="employer">Employer</Label>
                  <Input
                    id="employer"
                    value={formData.employer}
                    onChange={(e) => setFormData({ ...formData, employer: e.target.value })}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upload Documents</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="profileImage">Profile Image</Label>
                    <Input
                      id="profileImage"
                      type="file"
                      accept="image/*"
                      className="mt-1"
                      onChange={(e) => handleFileChange(e, "profileImage")}
                    />
                  </div>
                  <div>
                    <Label htmlFor="signature">Signature</Label>
                    <Input
                      id="signature"
                      type="file"
                      accept="image/*"
                      className="mt-1"
                      onChange={(e) => handleFileChange(e, "signature")}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="nicImage">NIC Image</Label>
                  <Input
                    id="nicImage"
                    type="file"
                    accept="image/*"
                    className="mt-1"
                    onChange={(e) => handleFileChange(e, "nicImage")}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">Save Customer</Button>
              <Button type="button" variant="outline" onClick={handleReset} className="flex-1">
                Reset Form
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default AddCustomer;
