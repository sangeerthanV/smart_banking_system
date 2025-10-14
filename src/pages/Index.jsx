import { Link } from "react-router-dom";
import { Users, Shield, Building2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Building2 className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Bank Management System
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive customer and guarantor management solution for modern banking operations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Customer Management</CardTitle>
              </div>
              <CardDescription className="text-base">
                Add, view, edit, and manage customer profiles with comprehensive personal and employment information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/customers">
                <Button className="w-full group">
                  Go to Customers
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-accent/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-2xl">Guarantor Management</CardTitle>
              </div>
              <CardDescription className="text-base">
                Track and manage guarantors linked to customers with detailed verification and contact information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/guarantors">
                <Button variant="secondary" className="w-full group">
                  Go to Guarantors
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Secure Data</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Access</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">Fast</div>
              <div className="text-sm text-muted-foreground">Processing</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
