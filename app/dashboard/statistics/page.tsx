"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Calendar, Download, Filter } from "lucide-react"

const trafficData = [
  { date: "2024-01", target: 4000, bot: 2400, blocked: 1500 },
  { date: "2024-02", target: 3000, bot: 1398, blocked: 1200 },
  { date: "2024-03", target: 2000, bot: 9800, blocked: 2500 },
  { date: "2024-04", target: 2780, bot: 3908, blocked: 1800 },
  { date: "2024-05", target: 1890, bot: 4800, blocked: 2200 },
  { date: "2024-06", target: 2390, bot: 3800, blocked: 1900 },
]

const geoData = [
  { name: "United States", value: 35, color: "#4F46E5" },
  { name: "Canada", value: 25, color: "#06B6D4" },
  { name: "United Kingdom", value: 20, color: "#8B5CF6" },
  { name: "Germany", value: 12, color: "#EC4899" },
  { name: "Others", value: 8, color: "#F59E0B" },
]

const campaignStats = [
  { campaign: "100-142", clicks: 15420, conversions: 342, revenue: "$5,234" },
  { campaign: "181-199", clicks: 12350, conversions: 278, revenue: "$4,102" },
  { campaign: "181-208", clicks: 9870, conversions: 201, revenue: "$3,456" },
  { campaign: "203-220", clicks: 7650, conversions: 156, revenue: "$2,789" },
]

export default function StatisticsPage() {
  const [dateRange, setDateRange] = useState("30")

  return (
    <>
      <DashboardHeader
        title="Campaign Statistics"
        breadcrumbs={[{ label: "Home" }, { label: "Statistics" }]}
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        }
      />

      <div className="flex-1 overflow-auto p-6">
        <div className="space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Total Traffic</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">245,892</div>
                <p className="text-sm text-green-600 mt-2">+12.5% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Target Traffic</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">156,234</div>
                <p className="text-sm text-green-600 mt-2">+8.2% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Bot Traffic</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">89,658</div>
                <p className="text-sm text-red-600 mt-2">-5.4% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Blocked Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">34,521</div>
                <p className="text-sm text-orange-600 mt-2">+3.1% from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Traffic Chart */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Traffic Overview</CardTitle>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="90">Last 90 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="target" stroke="#4F46E5" strokeWidth={2} name="Target Traffic" />
                  <Line type="monotone" dataKey="bot" stroke="#EC4899" strokeWidth={2} name="Bot Traffic" />
                  <Line type="monotone" dataKey="blocked" stroke="#F59E0B" strokeWidth={2} name="Blocked" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Geographic Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Geographic Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={geoData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {geoData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Campaign Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Top Campaigns</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {campaignStats.map((stat) => (
                    <div key={stat.campaign} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{stat.campaign}</div>
                        <div className="text-sm text-gray-500">{stat.clicks.toLocaleString()} clicks</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{stat.revenue}</div>
                        <div className="text-sm text-gray-500">{stat.conversions} conv.</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}
