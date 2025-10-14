import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Search } from "lucide-react";
import { mockCustomers, mockGuarantors } from "@/data/mockData.js";
import { useGuarantorContext } from "@/context/GuarantorContext.jsx";
import { toast } from "sonner";

const AddGuarantor = () => {
  const navigate = useNavigate();
  const { addGuarantor } = useGuarantorContext();
  const [customerSearch, setCustomerSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    nicPassport: "",
    dateOfBirth: "",
    relationship: "",
    address: "",
    phone: "",
    email: "",
    occupation: "",
    income: "",
  });

  const [images, setImages] = useState({
    profileImage: "",
    signature: "",
    nicImage: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCustomer) {
      toast.error("Please select a customer");
      return;
    }

    // Find the selected customer details
    const customer = mockCustomers.find(c => c.id === selectedCustomer);
    if (!customer) {
      toast.error("Selected customer not found");
      return;
    }

    // Create new guarantor object
    const newGuarantor = {
      id: `G${String(mockGuarantors.length + 1).padStart(3, '0')}`,
      customerId: selectedCustomer,
      customerName: customer.fullName,
      fullName: formData.fullName,
      nicPassport: formData.nicPassport,
      dateOfBirth: formData.dateOfBirth,
      relationship: formData.relationship,
      address: formData.address,
      phone: formData.phone,
      email: formData.email,
      occupation: formData.occupation,
      income: formData.income,
      status: "active",
      createdAt: new Date().toISOString().split('T')[0],
      ...(images.profileImage && { profileImage: images.profileImage }),
      ...(images.signature && { signature: images.signature }),
      ...(images.nicImage && { nicImage: images.nicImage }),
    };

    // Add guarantor using context
    addGuarantor(newGuarantor);

    toast.success("Guarantor added successfully!");
    navigate("/guarantors");
  };

  const handleReset = () => {
    setSelectedCustomer("");
    setCustomerSearch("");
    setFormData({
      fullName: "",
      nicPassport: "",
      dateOfBirth: "",
      relationship: "",
      address: "",
      phone: "",
      email: "",
      occupation: "",
      income: "",
    });
    setImages({
      profileImage: "",
      signature: "",
      nicImage: "",
    });
  };

  const handleImageUpload = (file, imageType) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        resolve(result);
      };
      reader.onerror = (e) => {
        reject(e);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = async (e, imageType) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await handleImageUpload(file, imageType);
        setImages(prev => ({
          ...prev,
          [imageType]: base64
        }));
      } catch (error) {
        toast.error(`Failed to upload ${imageType}`);
      }
    }
  };

  const filteredCustomers = mockCustomers.filter((customer) =>
    customer.fullName.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.id.includes(customerSearch)
  );

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/guarantors")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Add New Guarantor</h1>
            <p className="text-muted-foreground mt-1">Enter guarantor information below</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select Customer</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search customer by name or ID..."
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
                {customerSearch && (
                  <div className="mt-2 border rounded-md max-h-48 overflow-y-auto">
                    {filteredCustomers.map((customer) => (
                      <button
                        key={customer.id}
                        type="button"
                        onClick={() => {
                          setSelectedCustomer(customer.id);
                          setCustomerSearch(customer.fullName);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-muted transition-colors"
                      >
                        <div className="font-medium">{customer.fullName}</div>
                        <div className="text-sm text-muted-foreground">{customer.id}</div>
                      </button>
                    ))}
                  </div>
                )}
                {selectedCustomer && (
                  <div className="mt-2 p-3 bg-muted rounded-md">
                    <p className="text-sm font-medium">Selected Customer: {customerSearch}</p>
                  </div>
                )}
              </CardContent>
            </Card>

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
                  <Label htmlFor="relationship">Relationship to Customer</Label>
                  <Input
                    id="relationship"
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                    placeholder="e.g., Father, Spouse, Brother"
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
                      placeholder="e.g., $120000"
                      required
                    />
                  </div>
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
                      onChange={(e) => handleFileChange(e, 'profileImage')}
                    />
                  </div>
                  <div>
                    <Label htmlFor="signature">Signature</Label>
                    <Input
                      id="signature"
                      type="file"
                      accept="image/*"
                      className="mt-1"
                      onChange={(e) => handleFileChange(e, 'signature')}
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
                    onChange={(e) => handleFileChange(e, 'nicImage')}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">Save Guarantor</Button>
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

export default AddGuarantor;
