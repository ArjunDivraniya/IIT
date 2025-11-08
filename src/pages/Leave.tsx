import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plus, Clock } from "lucide-react";

const Leave = () => {
  const leaveRequests = [
    {
      employee: "John Doe",
      type: "Sick Leave",
      from: "2025-11-10",
      to: "2025-11-12",
      days: 3,
      status: "pending",
      reason: "Medical appointment",
    },
    {
      employee: "Sarah Smith",
      type: "Casual Leave",
      from: "2025-11-15",
      to: "2025-11-15",
      days: 1,
      status: "approved",
      reason: "Personal work",
    },
    {
      employee: "Mike Johnson",
      type: "Annual Leave",
      from: "2025-11-20",
      to: "2025-11-25",
      days: 6,
      status: "pending",
      reason: "Family vacation",
    },
    {
      employee: "Emma Wilson",
      type: "Sick Leave",
      from: "2025-11-08",
      to: "2025-11-09",
      days: 2,
      status: "rejected",
      reason: "Insufficient sick leave balance",
    },
  ];

  const leaveBalance = [
    { type: "Annual Leave", used: 8, total: 20, available: 12 },
    { type: "Sick Leave", used: 3, total: 12, available: 9 },
    { type: "Casual Leave", used: 2, total: 10, available: 8 },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Leave Management</h1>
              <p className="text-muted-foreground mt-1">Manage leave requests and balances</p>
            </div>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Apply Leave
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          {leaveBalance.map((balance, index) => (
            <Card key={index} className="transition-smooth hover:shadow-elegant">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {balance.type}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground mb-2">{balance.available}</div>
                <p className="text-xs text-muted-foreground mb-3">
                  {balance.used} used of {balance.total} days
                </p>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-smooth"
                    style={{ width: `${(balance.used / balance.total) * 100}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="transition-smooth hover:shadow-elegant">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center">
              <Calendar className="mr-2 h-5 w-5" />
              Leave Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {leaveRequests.map((request, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between p-4 border rounded-lg hover:bg-muted/50 transition-smooth"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">
                          {request.employee.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{request.employee}</p>
                        <p className="text-sm text-muted-foreground">{request.type}</p>
                      </div>
                    </div>
                    <div className="ml-13 space-y-1">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>
                          {request.from} to {request.to} ({request.days} days)
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{request.reason}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <Badge
                      variant={
                        request.status === "approved"
                          ? "default"
                          : request.status === "rejected"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {request.status}
                    </Badge>
                    {request.status === "pending" && (
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Reject
                        </Button>
                        <Button size="sm">Approve</Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Leave;
