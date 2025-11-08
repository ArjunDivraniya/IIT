import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, TrendingUp, TrendingDown, Calendar, FileText } from "lucide-react";

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");

  const attendanceReport = {
    averageAttendance: "94.2%",
    trend: "up",
    trendValue: "+2.3%",
    totalPresent: 234,
    totalAbsent: 14,
    lateArrivals: 8,
    earlyDepartures: 5,
  };

  const leaveReport = {
    totalRequests: 42,
    approved: 35,
    pending: 5,
    rejected: 2,
    mostUsedType: "Casual Leave",
  };

  const payrollReport = {
    totalPayout: "₹45,20,000",
    trend: "up",
    trendValue: "+8%",
    employeesPaid: 248,
    avgSalary: "₹1,82,258",
    totalDeductions: "₹7,20,000",
  };

  const departmentStats = [
    { name: "Engineering", employees: 85, attendance: "96%", avgSalary: "₹2,10,000" },
    { name: "Sales", employees: 62, attendance: "92%", avgSalary: "₹1,65,000" },
    { name: "Marketing", employees: 38, attendance: "94%", avgSalary: "₹1,55,000" },
    { name: "HR", employees: 22, attendance: "98%", avgSalary: "₹1,45,000" },
    { name: "Finance", employees: 41, attendance: "95%", avgSalary: "₹1,80,000" },
  ];

  const exportOptions = [
    { label: "Attendance Report", format: "Excel" },
    { label: "Leave Summary", format: "PDF" },
    { label: "Payroll Report", format: "Excel" },
    { label: "Employee Directory", format: "CSV" },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
              <p className="text-muted-foreground mt-1">Comprehensive insights into your workforce</p>
            </div>
            <div className="flex items-center space-x-3">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Custom Range
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="leave">Leave</TabsTrigger>
            <TabsTrigger value="payroll">Payroll</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Attendance Rate
                  </CardTitle>
                  {attendanceReport.trend === "up" ? (
                    <TrendingUp className="h-5 w-5 text-success" />
                  ) : (
                    <TrendingDown className="h-5 w-5 text-destructive" />
                  )}
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">
                    {attendanceReport.averageAttendance}
                  </div>
                  <p className="text-xs text-success mt-1">{attendanceReport.trendValue} from last period</p>
                </CardContent>
              </Card>

              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Leave Requests
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{leaveReport.totalRequests}</div>
                  <div className="flex items-center space-x-2 mt-2">
                    <Badge variant="default">{leaveReport.approved} Approved</Badge>
                    <Badge variant="secondary">{leaveReport.pending} Pending</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Payroll
                  </CardTitle>
                  {payrollReport.trend === "up" ? (
                    <TrendingUp className="h-5 w-5 text-success" />
                  ) : (
                    <TrendingDown className="h-5 w-5 text-destructive" />
                  )}
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">{payrollReport.totalPayout}</div>
                  <p className="text-xs text-success mt-1">{payrollReport.trendValue} from last period</p>
                </CardContent>
              </Card>
            </div>

            <Card className="transition-smooth hover:shadow-elegant">
              <CardHeader>
                <CardTitle className="text-foreground">Department Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Department
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                          Employees
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                          Attendance
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                          Avg Salary
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {departmentStats.map((dept, index) => (
                        <tr key={index} className="border-b hover:bg-muted/50 transition-smooth">
                          <td className="py-3 px-4 font-medium text-foreground">{dept.name}</td>
                          <td className="py-3 px-4 text-right text-foreground">{dept.employees}</td>
                          <td className="py-3 px-4 text-right">
                            <Badge variant="outline">{dept.attendance}</Badge>
                          </td>
                          <td className="py-3 px-4 text-right text-foreground">{dept.avgSalary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Attendance Tab */}
          <TabsContent value="attendance" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-4">
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Present</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-success">{attendanceReport.totalPresent}</div>
                </CardContent>
              </Card>
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Absent</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">{attendanceReport.totalAbsent}</div>
                </CardContent>
              </Card>
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Late</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-warning">{attendanceReport.lateArrivals}</div>
                </CardContent>
              </Card>
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Early Out</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-info">{attendanceReport.earlyDepartures}</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Leave Tab */}
          <TabsContent value="leave" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader>
                  <CardTitle className="text-foreground">Leave Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Requests</span>
                    <span className="text-lg font-bold text-foreground">{leaveReport.totalRequests}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Approved</span>
                    <span className="text-lg font-bold text-success">{leaveReport.approved}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Pending</span>
                    <span className="text-lg font-bold text-warning">{leaveReport.pending}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Rejected</span>
                    <span className="text-lg font-bold text-destructive">{leaveReport.rejected}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader>
                  <CardTitle className="text-foreground">Most Used Leave Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center h-32">
                    <Badge variant="default" className="text-lg px-4 py-2">
                      {leaveReport.mostUsedType}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Payroll Tab */}
          <TabsContent value="payroll" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Payout
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{payrollReport.totalPayout}</div>
                </CardContent>
              </Card>
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Employees Paid
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{payrollReport.employeesPaid}</div>
                </CardContent>
              </Card>
              <Card className="transition-smooth hover:shadow-elegant">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Total Deductions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">{payrollReport.totalDeductions}</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export" className="space-y-6">
            <Card className="transition-smooth hover:shadow-elegant">
              <CardHeader>
                <CardTitle className="text-foreground">Export Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {exportOptions.map((option, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-smooth"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">{option.label}</p>
                          <p className="text-sm text-muted-foreground">{option.format} format</p>
                        </div>
                      </div>
                      <Button size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Reports;
