import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Key, Terminal, Lock } from "lucide-react"

export default function APIPage() {
  return (
    <>
      <DashboardHeader title="API Documentation" breadcrumbs={[{ label: "Home" }, { label: "API" }]} />

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Welcome Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Code className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-2xl">API Integration</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">Connect your applications with our powerful API</p>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* API Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Key className="w-8 h-8 text-blue-600" />
                  <CardTitle>Authentication</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Secure API key authentication for all endpoints and requests.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Terminal className="w-8 h-8 text-purple-600" />
                  <CardTitle>REST Endpoints</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Full REST API for managing campaigns, analytics, and conversions.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Lock className="w-8 h-8 text-orange-600" />
                  <CardTitle>Rate Limiting</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Fair usage policies and rate limits to ensure system stability.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Code className="w-8 h-8 text-green-600" />
                  <CardTitle>Code Examples</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Sample code in multiple programming languages for quick integration.</p>
              </CardContent>
            </Card>
          </div>

          {/* API Key Section */}
          <Card>
            <CardHeader>
              <CardTitle>Your API Key</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg font-mono text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">API Key will be displayed here</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500">Keep your API key secure and never share it publicly.</p>
              </div>
            </CardContent>
          </Card>

          {/* Coming Soon Notice */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">API Documentation Coming Soon</h3>
                <p className="text-gray-600">
                  We're building comprehensive API documentation with detailed endpoints, examples, and SDKs for popular
                  languages.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
