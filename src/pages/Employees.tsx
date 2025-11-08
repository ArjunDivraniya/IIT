import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Mail, Phone } from "lucide-react";

const Employees = () => {
  const employees = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@workzen.com",
      phone: "+91 98765 43210",
      department: "Engineering",
      role: "Senior Developer",
      status: "Active",
    },
    {
      id: 2,
      name: "Sarah Smith",
      email: "sarah.smith@workzen.com",
      phone: "+91 98765 43211",
      department: "Human Resources",
      role: "HR Manager",
      status: "Active",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike.johnson@workzen.com",
      phone: "+91 98765 43212",
      department: "Finance",
      role: "Accountant",
      status: "Active",
    },
    {
      id: 4,
      name: "Emma Wilson",
      email: "emma.wilson@workzen.com",
      phone: "+91 98765 43213",
      department: "Marketing",
      role: "Marketing Lead",
      status: "Active",
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Employee Directory</h1>
              <p className="text-muted-foreground mt-1">Manage your workforce</p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Employee
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search employees by name, department, or role..."
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {employees.map((employee) => (
            <Card key={employee.id} className="transition-smooth hover:shadow-elegant">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">
                        {employee.name.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{employee.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{employee.role}</p>
                    </div>
                  </div>
                  <Badge variant="secondary">{employee.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{employee.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{employee.phone}</span>
                </div>
                <div className="pt-2">
                  <Badge variant="outline">{employee.department}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Employees;
