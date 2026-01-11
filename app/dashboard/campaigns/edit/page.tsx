"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowUp } from "lucide-react"

export default function CampaignEditPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("iframe")
  const [reverseIntegration, setReverseIntegration] = useState(false)
  const [blockIntegration, setBlockIntegration] = useState(false)
  const [passingLabels, setPassingLabels] = useState(false)
  const [disableVPN, setDisableVPN] = useState(false)
  const [logicType, setLogicType] = useState("default")

  return (
    <>
      <DashboardHeader
        title="Settings for campaign"
        breadcrumbs={[{ label: "Home" }, { label: "Pages" }, { label: "Campaign" }]}
      />

      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="max-w-7xl mx-auto p-6">
          <div className="space-y-6">
            {/* Campaign Name */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <Label htmlFor="campaign-name" className="text-gray-700">
                <span className="text-red-500">*</span> Campaign Name
              </Label>
              <Input id="campaign-name" className="mt-2" placeholder="" />
            </div>

            {/* Geo, Language, Tag */}
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Label htmlFor="geo" className="text-gray-700">
                  <span className="text-red-500">*</span> Target geolocation
                </Label>
                <Select>
                  <SelectTrigger id="geo" className="mt-2">
                    <SelectValue placeholder="Please select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="ca">Canada</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="au">Australia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Label htmlFor="language" className="text-gray-700">
                  Language (optional)
                </Label>
                <Select>
                  <SelectTrigger id="language" className="mt-2">
                    <SelectValue placeholder="Please select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Label htmlFor="tag" className="text-gray-700">
                  Tag Select
                </Label>
                <Select>
                  <SelectTrigger id="tag" className="mt-2">
                    <SelectValue placeholder="Please select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tag1">Tag 1</SelectItem>
                    <SelectItem value="tag2">Tag 2</SelectItem>
                    <SelectItem value="tag3">Tag 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Integration Toggles */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <Label className="text-gray-700 text-sm">Reverse integration</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`mt-2 w-16 ${reverseIntegration ? "bg-green-50 text-green-600 border-green-200" : "bg-gray-50 text-gray-500"}`}
                    onClick={() => setReverseIntegration(!reverseIntegration)}
                  >
                    {reverseIntegration ? "On" : "Off"}
                  </Button>
                </div>

                <div>
                  <Label className="text-gray-700 text-sm">Block integration</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`mt-2 w-16 ${blockIntegration ? "bg-green-50 text-green-600 border-green-200" : "bg-gray-50 text-gray-500"}`}
                    onClick={() => setBlockIntegration(!blockIntegration)}
                  >
                    {blockIntegration ? "On" : "Off"}
                  </Button>
                </div>

                <div>
                  <Label className="text-gray-700 text-sm">Passing labels /get parameters of ad networks</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`mt-2 w-16 ${passingLabels ? "bg-green-50 text-green-600 border-green-200" : "bg-gray-50 text-gray-500"}`}
                    onClick={() => setPassingLabels(!passingLabels)}
                  >
                    {passingLabels ? "On" : "Off"}
                  </Button>
                </div>

                <div>
                  <Label className="text-gray-700 text-sm">Disable additional VPN/proxy blacklists</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    className={`mt-2 w-16 ${disableVPN ? "bg-green-50 text-green-600 border-green-200" : "bg-gray-50 text-gray-500"}`}
                    onClick={() => setDisableVPN(!disableVPN)}
                  >
                    {disableVPN ? "On" : "Off"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Logic Type Buttons */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex gap-3">
                <Button
                  variant={logicType === "default" ? "default" : "outline"}
                  className={
                    logicType === "default"
                      ? "bg-indigo-600 hover:bg-indigo-700"
                      : "border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                  }
                  onClick={() => setLogicType("default")}
                >
                  Default Logic
                </Button>
                <Button
                  variant={logicType === "split" ? "default" : "outline"}
                  className={logicType === "split" ? "bg-indigo-600 hover:bg-indigo-700" : ""}
                  onClick={() => setLogicType("split")}
                >
                  Split logic
                </Button>
                <Button
                  variant={logicType === "multi" ? "default" : "outline"}
                  className={logicType === "multi" ? "bg-indigo-600 hover:bg-indigo-700" : ""}
                  onClick={() => setLogicType("multi")}
                >
                  Split multi logic
                </Button>
              </div>
            </div>

            {/* Target URL */}
            <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-indigo-600">
              <Label htmlFor="target-url" className="text-gray-700">
                <span className="text-red-500">*</span> Link to the target page. Either full url or local file (e.g.
                target-page.php, https://offer.com/)
              </Label>
              <Input id="target-url" className="mt-2" placeholder="" />
            </div>

            {/* Tabs Section */}
            <div className="bg-white rounded-lg shadow-sm">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                  <TabsTrigger
                    value="iframe"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent"
                  >
                    iFrame
                  </TabsTrigger>
                  <TabsTrigger
                    value="redirect"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent"
                  >
                    Redirect
                  </TabsTrigger>
                  <TabsTrigger
                    value="content"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent"
                  >
                    Content
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="iframe" className="p-6">
                  <p className="text-sm text-gray-500">iFrame content configuration</p>
                </TabsContent>
                <TabsContent value="redirect" className="p-6">
                  <p className="text-sm text-gray-500">Redirect configuration</p>
                </TabsContent>
                <TabsContent value="content" className="p-6">
                  <p className="text-sm text-gray-500">Content configuration</p>
                </TabsContent>
              </Tabs>
            </div>

            {/* Bot Link */}
            <div className="bg-white rounded-lg p-6 shadow-sm border-l-4 border-indigo-600">
              <Label htmlFor="bot-link" className="text-gray-700">
                <span className="text-red-500">*</span> Link for bots. Local files only (e.g. bot.php, ignore.html)
              </Label>
              <Input id="bot-link" className="mt-2" placeholder="" />
            </div>

            {/* Team Users & Conversion Section */}
            <div className="bg-gray-100 rounded-lg p-6 space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <Label htmlFor="team-users" className="text-gray-700">
                  Team Users:
                </Label>
                <Select>
                  <SelectTrigger id="team-users" className="mt-2">
                    <SelectValue placeholder="Please select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user1">User 1</SelectItem>
                    <SelectItem value="user2">User 2</SelectItem>
                    <SelectItem value="user3">User 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-indigo-600">
                <p className="text-sm text-gray-600 mb-3">
                  To track conversions, specify the PP (partner program) click identifier. For example: clickid, subid,
                  etc
                </p>
                <Input placeholder="Enter click identifier" />
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <Label className="text-sm text-gray-600">Postback link [POST/GET]:</Label>
                <p className="text-sm font-mono mt-2 text-gray-800">https://api.example.com/v1/postback</p>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex items-center gap-3">
              <Button className="bg-indigo-600 hover:bg-indigo-700 px-8">Save</Button>
              <Button
                variant="ghost"
                size="icon"
                className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <ArrowUp className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
