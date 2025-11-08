import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Clock, Calendar, DollarSign, TrendingUp, FileText } from "lucide-react";

const Dashboard = () => {
  const [userRole] = useState<"admin" | "hr" | "payroll" | "employee">("admin");

  const stats = [
    {
      title: "Total Employees",
      value: "248",
      change: "+12%",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Present Today",
      value: "234",
      change: "94.4%",
      icon: Clock,
      color: "text-success",
    },
    {
      title: "Pending Leaves",
      value: "18",
      change: "-3 from yesterday",
      icon: Calendar,
      color: "text-warning",
    },
    {
      title: "Monthly Payroll",
      value: "₹45.2L",
      change: "+8% from last month",
      icon: DollarSign,
      color: "text-info",
    },
  ];

  const recentActivities = [
    { name: "John Doe", action: "submitted leave request", time: "2 hours ago" },
    { name: "Sarah Smith", action: "checked in", time: "3 hours ago" },
    { name: "Mike Johnson", action: "payslip generated", time: "5 hours ago" },
    { name: "Emma Wilson", action: "profile updated", time: "1 day ago" },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="transition-smooth hover:shadow-elegant">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Quick Actions */}
          <Card className="transition-smooth hover:shadow-elegant">
            <CardHeader>
              <CardTitle className="text-foreground">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Clock className="mr-2 h-4 w-4" />
                Mark Attendance
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Request Leave
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                View Payslip
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <TrendingUp className="mr-2 h-4 w-4" />
                View Reports
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="transition-smooth hover:shadow-elegant">
            <CardHeader>
              <CardTitle className="text-foreground">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 mt-2 rounded-full bg-primary" />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">{activity.name}</span>{" "}
                        <span className="text-muted-foreground">{activity.action}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
