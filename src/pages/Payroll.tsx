import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Download, Eye } from "lucide-react";

const Payroll = () => {
  const payrollSummary = [
    {
      month: "October 2025",
      totalEmployees: 248,
      grossPay: "₹52,40,000",
      deductions: "₹7,20,000",
      netPay: "₹45,20,000",
      status: "processed",
    },
    {
      month: "September 2025",
      totalEmployees: 246,
      grossPay: "₹51,80,000",
      deductions: "₹7,00,000",
      netPay: "₹44,80,000",
      status: "processed",
    },
  ];

  const recentPayslips = [
    {
      employee: "John Doe",
      month: "October 2025",
      basic: "₹50,000",
      allowances: "₹20,000",
      deductions: "₹8,500",
      netPay: "₹61,500",
    },
    {
      employee: "Sarah Smith",
      month: "October 2025",
      basic: "₹45,000",
      allowances: "₹18,000",
      deductions: "₹7,500",
      netPay: "₹55,500",
    },
    {
      employee: "Mike Johnson",
      month: "October 2025",
      basic: "₹40,000",
      allowances: "₹15,000",
      deductions: "₹6,500",
      netPay: "₹48,500",
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Payroll Management</h1>
              <p className="text-muted-foreground mt-1">Process payroll and generate payslips</p>
            </div>
            <Button>
              <DollarSign className="mr-2 h-4 w-4" />
              Process Payroll
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="space-y-6">
          {payrollSummary.map((summary, index) => (
            <Card key={index} className="transition-smooth hover:shadow-elegant">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">{summary.month}</CardTitle>
                  <Badge variant="default">{summary.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Employees</p>
                    <p className="text-2xl font-bold text-foreground">{summary.totalEmployees}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Gross Pay</p>
                    <p className="text-2xl font-bold text-foreground">{summary.grossPay}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Deductions</p>
                    <p className="text-2xl font-bold text-destructive">{summary.deductions}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Net Pay</p>
                    <p className="text-2xl font-bold text-success">{summary.netPay}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t flex space-x-3">
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Download Report
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 transition-smooth hover:shadow-elegant">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Payslips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Employee
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Period
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                      Basic Salary
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                      Allowances
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                      Deductions
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                      Net Pay
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentPayslips.map((payslip, index) => (
                    <tr key={index} className="border-b hover:bg-muted/50 transition-smooth">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">
                              {payslip.employee.split(" ").map(n => n[0]).join("")}
                            </span>
                          </div>
                          <span className="font-medium text-foreground">{payslip.employee}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{payslip.month}</td>
                      <td className="py-3 px-4 text-sm text-right text-foreground">
                        {payslip.basic}
                      </td>
                      <td className="py-3 px-4 text-sm text-right text-foreground">
                        {payslip.allowances}
                      </td>
                      <td className="py-3 px-4 text-sm text-right text-destructive">
                        {payslip.deductions}
                      </td>
                      <td className="py-3 px-4 text-sm text-right font-medium text-success">
                        {payslip.netPay}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Payroll;
