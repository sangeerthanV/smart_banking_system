import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "@/components/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useGuarantorContext } from "@/context/GuarantorContext.jsx";
import { toast } from "sonner";

const EditGuarantor = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { guarantors, updateGuarantor } = useGuarantorContext();
  const guarantor = guarantors.find((g) => g.id === id);

  const [formData, setFormData] = useState({
    fullName: guarantor?.fullName || "",
    nicPassport: guarantor?.nicPassport || "",
    dateOfBirth: guarantor?.dateOfBirth || "",
    relationship: guarantor?.relationship || "",
    address: guarantor?.address || "",
    phone: guarantor?.phone || "",
    email: guarantor?.email || "",
    occupation: guarantor?.occupation || "",
    income: guarantor?.income || "",
  });

  const [images, setImages] = useState({
    profileImage: guarantor?.profileImage || "",
    signature: guarantor?.signature || "",
    nicImage: guarantor?.nicImage || "",
  });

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!guarantor) {
      toast.error("Guarantor not found");
      return;
    }

    // Update guarantor with form data and images
    updateGuarantor({
      ...guarantor,
      fullName: formData.fullName,
      nicPassport: formData.nicPassport,
      dateOfBirth: formData.dateOfBirth,
      relationship: formData.relationship,
      address: formData.address,
      phone: formData.phone,
      email: formData.email,
      occupation: formData.occupation,
      income: formData.income,
      ...(images.profileImage && { profileImage: images.profileImage }),
      ...(images.signature && { signature: images.signature }),
      ...(images.nicImage && { nicImage: images.nicImage }),
    });

    toast.success("Guarantor updated successfully!");
    navigate(`/guarantors/view/${id}`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(`/guarantors/view/${id}`)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Edit Guarantor</h1>
            <p className="text-muted-foreground mt-1">Update guarantor information</p>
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
                  <Label htmlFor="relationship">Relationship to Customer</Label>
                  <Input
                    id="relationship"
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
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
                    {guarantor.profileImage && (
                      <div className="mb-2">
                        <img
                          src={guarantor.profileImage}
                          alt="Current Profile"
                          className="w-20 h-20 rounded-full object-cover border"
                        />
                        <p className="text-xs text-muted-foreground mt-1">Current image</p>
                      </div>
                    )}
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
                    {guarantor.signature && (
                      <div className="mb-2">
                        <img
                          src={guarantor.signature}
                          alt="Current Signature"
                          className="w-20 h-16 object-contain border"
                        />
                        <p className="text-xs text-muted-foreground mt-1">Current image</p>
                      </div>
                    )}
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
                  {guarantor.nicImage && (
                    <div className="mb-2">
                      <img
                        src={guarantor.nicImage}
                        alt="Current NIC"
                        className="w-20 h-16 object-contain border"
                      />
                      <p className="text-xs text-muted-foreground mt-1">Current image</p>
                    </div>
                  )}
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
              <Button type="submit" className="flex-1">Save Changes</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(`/guarantors/view/${id}`)}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default EditGuarantor;
