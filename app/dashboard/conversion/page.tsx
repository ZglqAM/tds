"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Download, Filter, Search, Settings } from "lucide-react"

interface ConversionData {
  id: string
  campaign: string
  source: string
  medium: string
  utmCampaign: string
  utmContent: string
  clicks: number
  conversions: number
  conversionRate: number
  revenue: string
}

const mockConversions: ConversionData[] = [
  {
    id: "1",
    campaign: "100-142",
    source: "google",
    medium: "cpc",
    utmCampaign: "spring_sale",
    utmContent: "banner_1",
    clicks: 1250,
    conversions: 45,
    conversionRate: 3.6,
    revenue: "$2,345",
  },
  {
    id: "2",
    campaign: "181-199",
    source: "facebook",
    medium: "social",
    utmCampaign: "summer_promo",
    utmContent: "ad_set_2",
    clicks: 980,
    conversions: 32,
    conversionRate: 3.27,
    revenue: "$1,890",
  },
  {
    id: "3",
    campaign: "181-208",
    source: "twitter",
    medium: "social",
    utmCampaign: "launch_campaign",
    utmContent: "tweet_1",
    clicks: 756,
    conversions: 28,
    conversionRate: 3.7,
    revenue: "$1,567",
  },
]

export default function ConversionPage() {
  const [conversions] = useState<ConversionData[]>(mockConversions)
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set())
  const [showFilters, setShowFilters] = useState(true)

  const toggleItem = (id: string) => {
    const newSelected = new Set(selectedItems)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedItems(newSelected)
  }

  const totalConversions = conversions.reduce((sum, item) => sum + item.conversions, 0)
  const totalRevenue = conversions.reduce((sum, item) => {
    return sum + Number.parseFloat(item.revenue.replace("$", "").replace(",", ""))
  }, 0)

  return (
    <>
      <DashboardHeader
        title="Conversion Tracking"
        breadcrumbs={[{ label: "Home" }, { label: "Conversion" }]}
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              UTM Settings
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        }
      />

      <div className="flex-1 overflow-auto p-6">
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Total Conversions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">{totalConversions}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Avg. Conversion Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">3.52%</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Avg. Revenue per Conv.</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">$54.78</div>
              </CardContent>
            </Card>
          </div>

          {/* Filters Section */}
          {showFilters && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filters & UTM Parameters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="source">Source</Label>
                    <Input id="source" placeholder="e.g., google, facebook" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="medium">Medium</Label>
                    <Input id="medium" placeholder="e.g., cpc, social" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="campaign">Campaign</Label>
                    <Input id="campaign" placeholder="Campaign name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="content">Content</Label>
                    <Input id="content" placeholder="Ad content" />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2 mt-4">
                  <Button variant="outline" size="sm">
                    Reset
                  </Button>
                  <Button size="sm" className="bg-indigo-700 hover:bg-indigo-800">
                    <Search className="w-4 h-4 mr-2" />
                    Apply Filters
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Conversions Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Conversion Data</CardTitle>
                <span className="text-sm text-gray-500">Total: {conversions.length} entries</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <Checkbox />
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Campaign</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Source</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Medium</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">UTM Campaign</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">UTM Content</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Clicks</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Conversions</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Conv. Rate</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Revenue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {conversions.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <Checkbox checked={selectedItems.has(item.id)} onCheckedChange={() => toggleItem(item.id)} />
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm font-medium text-gray-900">{item.campaign}</span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm text-gray-600">{item.source}</span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm text-gray-600">{item.medium}</span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm text-gray-600">{item.utmCampaign}</span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm text-gray-600">{item.utmContent}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm text-gray-900">{item.clicks.toLocaleString()}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm font-medium text-gray-900">{item.conversions}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm text-green-600 font-medium">{item.conversionRate}%</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span className="text-sm font-semibold text-gray-900">{item.revenue}</span>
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
    </>
  )
}
