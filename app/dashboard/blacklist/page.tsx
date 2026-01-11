"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Trash, Search, Upload } from "lucide-react"

interface BlacklistEntry {
  id: string
  type: "ip" | "ua" | "referrer"
  value: string
  reason: string
  dateAdded: string
}

const mockBlacklist: BlacklistEntry[] = [
  {
    id: "1",
    type: "ip",
    value: "192.168.1.100",
    reason: "Suspicious bot activity",
    dateAdded: "2024-01-15",
  },
  {
    id: "2",
    type: "ua",
    value: "BadBot/1.0",
    reason: "Known malicious user agent",
    dateAdded: "2024-01-14",
  },
  {
    id: "3",
    type: "referrer",
    value: "spam-site.com",
    reason: "Spam referrer",
    dateAdded: "2024-01-13",
  },
  {
    id: "4",
    type: "ip",
    value: "10.0.0.50",
    reason: "Repeated failed requests",
    dateAdded: "2024-01-12",
  },
]

export default function BlacklistPage() {
  const [blacklist, setBlacklist] = useState<BlacklistEntry[]>(mockBlacklist)
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set())
  const [showAddForm, setShowAddForm] = useState(false)

  const toggleItem = (id: string) => {
    const newSelected = new Set(selectedItems)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedItems(newSelected)
  }

  const deleteSelected = () => {
    setBlacklist(blacklist.filter((item) => !selectedItems.has(item.id)))
    setSelectedItems(new Set())
  }

  return (
    <>
      <DashboardHeader
        title="Blacklist Management"
        breadcrumbs={[{ label: "Home" }, { label: "Blacklist" }]}
        action={
          <Button className="bg-indigo-700 hover:bg-indigo-800" onClick={() => setShowAddForm(!showAddForm)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Entry
          </Button>
        }
      />

      <div className="flex-1 overflow-auto p-6">
        <div className="space-y-6">
          {/* Add Entry Form */}
          {showAddForm && (
            <Card>
              <CardHeader>
                <CardTitle>Add New Blacklist Entry</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="type">Entry Type</Label>
                      <select id="type" className="w-full h-10 px-3 rounded-md border border-gray-300 bg-white text-sm">
                        <option value="ip">IP Address</option>
                        <option value="ua">User Agent</option>
                        <option value="referrer">Referrer</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="value">Value</Label>
                      <Input id="value" placeholder="Enter IP, user agent, or referrer" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reason">Reason (Optional)</Label>
                    <Textarea id="reason" placeholder="Why is this entry being blacklisted?" rows={3} />
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowAddForm(false)}>
                      Cancel
                    </Button>
                    <Button className="bg-indigo-700 hover:bg-indigo-800">Add to Blacklist</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Bulk Actions */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input placeholder="Search blacklist..." className="pl-10" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Import
                  </Button>
                  {selectedItems.size > 0 && (
                    <Button variant="destructive" size="sm" onClick={deleteSelected}>
                      <Trash className="w-4 h-4 mr-2" />
                      Delete ({selectedItems.size})
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Blacklist Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Blacklist Entries</CardTitle>
                <span className="text-sm text-gray-500">Total: {blacklist.length} entries</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left">
                        <Checkbox
                          checked={selectedItems.size === blacklist.length}
                          onCheckedChange={() => {
                            if (selectedItems.size === blacklist.length) {
                              setSelectedItems(new Set())
                            } else {
                              setSelectedItems(new Set(blacklist.map((item) => item.id)))
                            }
                          }}
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Type</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Value</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Reason</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Date Added</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {blacklist.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <Checkbox checked={selectedItems.has(item.id)} onCheckedChange={() => toggleItem(item.id)} />
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              item.type === "ip"
                                ? "bg-blue-100 text-blue-800"
                                : item.type === "ua"
                                  ? "bg-purple-100 text-purple-800"
                                  : "bg-orange-100 text-orange-800"
                            }`}
                          >
                            {item.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm font-mono text-gray-900">{item.value}</span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm text-gray-600">{item.reason}</span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-sm text-gray-600">{item.dateAdded}</span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="w-8 h-8 text-red-600 hover:bg-red-50"
                            onClick={() => {
                              setBlacklist(blacklist.filter((b) => b.id !== item.id))
                            }}
                          >
                            <Trash className="w-4 h-4" />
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
    </>
  )
}
