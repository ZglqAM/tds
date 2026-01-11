import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Book, HelpCircle } from "lucide-react"

export default function DocumentationPage() {
  return (
    <>
      <DashboardHeader title="Documentation" breadcrumbs={[{ label: "Home" }, { label: "Documentation" }]} />

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Welcome Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Book className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Welcome to Documentation</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">Comprehensive guides and resources</p>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Placeholder Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                  <CardTitle>Getting Started</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Learn how to set up your first campaign and start tracking traffic.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Book className="w-8 h-8 text-green-600" />
                  <CardTitle>User Guide</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Detailed instructions for all platform features and capabilities.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-8 h-8 text-purple-600" />
                  <CardTitle>Best Practices</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Tips and strategies for optimizing your campaigns and analytics.</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-orange-600" />
                  <CardTitle>Troubleshooting</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Solutions to common issues and frequently asked questions.</p>
              </CardContent>
            </Card>
          </div>

          {/* Coming Soon Notice */}
          <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">Documentation Coming Soon</h3>
                <p className="text-gray-600">
                  We're working on comprehensive documentation to help you get the most out of the platform.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
