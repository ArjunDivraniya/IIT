import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, XCircle, Calendar } from "lucide-react";

const Attendance = () => {
  const todayAttendance = [
    { name: "John Doe", checkIn: "09:15 AM", status: "present" },
    { name: "Sarah Smith", checkIn: "09:05 AM", status: "present" },
    { name: "Mike Johnson", checkIn: "10:30 AM", status: "late" },
    { name: "Emma Wilson", checkIn: "-", status: "absent" },
  ];

  const weeklyStats = [
    { day: "Mon", present: 242, absent: 6 },
    { day: "Tue", present: 238, absent: 10 },
    { day: "Wed", present: 245, absent: 3 },
    { day: "Thu", present: 240, absent: 8 },
    { day: "Fri", present: 234, absent: 14 },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Attendance</h1>
              <p className="text-muted-foreground mt-1">Track employee attendance</p>
            </div>
            <Button>
              <Clock className="mr-2 h-4 w-4" />
              Mark Attendance
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card className="transition-smooth hover:shadow-elegant">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Present Today
              </CardTitle>
              <CheckCircle className="h-5 w-5 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">234</div>
              <p className="text-xs text-muted-foreground mt-1">94.4% of workforce</p>
            </CardContent>
          </Card>

          <Card className="transition-smooth hover:shadow-elegant">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Late Arrivals
              </CardTitle>
              <Clock className="h-5 w-5 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">8</div>
              <p className="text-xs text-muted-foreground mt-1">3.2% of present</p>
            </CardContent>
          </Card>

          <Card className="transition-smooth hover:shadow-elegant">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Absent Today
              </CardTitle>
              <XCircle className="h-5 w-5 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">14</div>
              <p className="text-xs text-muted-foreground mt-1">5.6% of workforce</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="transition-smooth hover:shadow-elegant">
            <CardHeader>
              <CardTitle className="text-foreground">Today's Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayAttendance.map((record, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b last:border-0">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">
                          {record.name.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{record.name}</p>
                        <p className="text-sm text-muted-foreground">{record.checkIn}</p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        record.status === "present"
                          ? "default"
                          : record.status === "late"
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {record.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="transition-smooth hover:shadow-elegant">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                Weekly Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weeklyStats.map((stat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{stat.day}</span>
                      <span className="text-sm text-muted-foreground">
                        {stat.present} / {stat.present + stat.absent}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-success h-2 rounded-full transition-smooth"
                        style={{
                          width: `${(stat.present / (stat.present + stat.absent)) * 100}%`,
                        }}
                      />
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

export default Attendance;
