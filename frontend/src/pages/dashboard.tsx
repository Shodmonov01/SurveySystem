import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClipboardIcon, BarChart3Icon, CheckCircleIcon, UsersIcon } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="space-y-6 py-6 mx-6">
      <PageHeader heading="Dashboard" />
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Surveys</CardTitle>
            <ClipboardIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Responses</CardTitle>
            <BarChart3Icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">548</div>
            <p className="text-xs text-muted-foreground">+42 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <CheckCircleIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89%</div>
            <p className="text-xs text-muted-foreground">+3% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Average NPS</CardTitle>
            <UsersIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.3</div>
            <p className="text-xs text-muted-foreground">+0.2 from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Recent Surveys</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {["Net Promoter Score Survey", "Product Feedback", "Website Satisfaction", "Customer Experience"].map((survey, i) => (
                <div key={i} className="flex items-center justify-between rounded-md p-2 hover:bg-muted">
                  <span className="text-sm font-medium">{survey}</span>
                  <span className="text-xs text-muted-foreground">{new Date(Date.now() - i * 2 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Response Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-end">
              {[40, 25, 38, 52, 48, 65, 70].map((height, index) => (
                <div key={index} className="flex-1 mx-1">
                  <div 
                    className="bg-primary rounded-t-sm animate-in fade-in slide-in-from-bottom-4 duration-300" 
                    style={{ 
                      height: `${height}%`,
                      animationDelay: `${index * 50}ms` 
                    }}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}