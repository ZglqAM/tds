"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  BarChart3,
  Download,
  Calendar,
  Edit,
  Copy,
  Trash,
  ChevronDown,
  RefreshCw,
  LinkIcon,
  Target,
  Plus,
} from "lucide-react"

interface Campaign {
  id: string
  name: string
  targetUrl: string
  botUrl: string
  geo: string
  targetTraffic: string
  botTraffic: string
  tag: string
  conversion: string
  status: "active" | "paused" | "stopped"
}

const mockCampaigns: Campaign[] = [
  {
    id: "100-142",
    name: "100-142",
    targetUrl: "https://dluehost.com/my...",
    botUrl: "content.php",
    geo: 'Include: ["CA"]',
    targetTraffic: "0/0",
    botTraffic: "0/0",
    tag: "",
    conversion: "",
    status: "active",
  },
  {
    id: "181-199",
    name: "181-199 again",
    targetUrl: "https://identity.vvpengen...",
    botUrl: "content.php",
    geo: 'Include: ["CA","US"]',
    targetTraffic: "0/0",
    botTraffic: "0/0",
    tag: "",
    conversion: "",
    status: "active",
  },
  {
    id: "181-208",
    name: "181-208",
    targetUrl: "https://identity.vvpengen...",
    botUrl: "content.php",
    geo: 'Include: ["US"]',
    targetTraffic: "0/0",
    botTraffic: "0/0",
    tag: "",
    conversion: "",
    status: "active",
  },
  {
    id: "203-220",
    name: "203-220",
    targetUrl: "https://my.kinsta.com/log...",
    botUrl: "content.php",
    geo: 'Include: ["CA","US"]',
    targetTraffic: "0/0",
    botTraffic: "0/0",
    tag: "",
    conversion: "",
    status: "active",
  },
]

export default function CampaignsPage() {
  const router = useRouter()
  const [campaigns] = useState<Campaign[]>(mockCampaigns)
  const [selectedCampaigns, setSelectedCampaigns] = useState<Set<string>>(new Set())

  const toggleCampaign = (id: string) => {
    const newSelected = new Set(selectedCampaigns)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedCampaigns(newSelected)
  }

  const toggleAll = () => {
    if (selectedCampaigns.size === campaigns.length) {
      setSelectedCampaigns(new Set())
    } else {
      setSelectedCampaigns(new Set(campaigns.map((c) => c.id)))
    }
  }

  const handleAddCampaign = () => {
    router.push("/dashboard/campaigns/edit")
  }

  return (
    <>
      <DashboardHeader
        title="Campaign"
        breadcrumbs={[{ label: "Home" }, { label: "Pages" }, { label: "Campaign" }]}
        action={
          <Button onClick={handleAddCampaign} className="bg-indigo-700 hover:bg-indigo-800">
            Add Campaign
          </Button>
        }
      />

      <div className="flex-1 overflow-auto">
        <div className="p-6 space-y-6">
          {/* Tag Filter Section */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">Tag Filter:</span>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-orange-600 border-orange-200 hover:bg-orange-50 bg-transparent"
                >
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Reset
                </Button>
              </div>
              <Button variant="ghost" size="sm">
                <ChevronDown className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Campaigns Table */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <span className="text-sm text-gray-600">Total: {campaigns.length}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">1</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left">
                      <Checkbox checked={selectedCampaigns.size === campaigns.length} onCheckedChange={toggleAll} />
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Campaign</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Target URL</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Bot URL</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Geo</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Target Traffic</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Bot Traffic</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Tag</th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Conv./Rev.</th>
                    <th className="px-6 py-3 text-right text-sm font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {campaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <Checkbox
                          checked={selectedCampaigns.has(campaign.id)}
                          onCheckedChange={() => toggleCampaign(campaign.id)}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <LinkIcon className="w-4 h-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-900">{campaign.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600 truncate max-w-[200px] block">{campaign.targetUrl}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{campaign.botUrl}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{campaign.geo}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-900">{campaign.targetTraffic}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-900">{campaign.botTraffic}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{campaign.tag || "-"}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Button size="icon" variant="ghost" className="w-8 h-8 text-gray-400 hover:text-gray-600">
                          <Plus className="w-5 h-5" />
                        </Button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <Button size="icon" variant="ghost" className="w-8 h-8 text-indigo-600 hover:bg-indigo-50">
                            <LinkIcon className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="w-8 h-8 text-blue-600 hover:bg-blue-50">
                            <BarChart3 className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="w-8 h-8 text-indigo-600 hover:bg-indigo-50">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="w-8 h-8 text-blue-600 hover:bg-blue-50">
                            <Calendar className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="w-8 h-8 text-orange-600 hover:bg-orange-50">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="w-8 h-8 text-blue-600 hover:bg-blue-50">
                            <Target className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="w-8 h-8 text-yellow-600 hover:bg-yellow-50">
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="w-8 h-8 text-pink-600 hover:bg-pink-50">
                            <Trash className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
