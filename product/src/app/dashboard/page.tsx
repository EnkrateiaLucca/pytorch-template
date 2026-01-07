import { getAuthSession } from '@/lib/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart3, Users, DollarSign, TrendingUp } from 'lucide-react'

const stats = [
  {
    name: 'Total Revenue',
    value: '$12,450',
    change: '+12%',
    changeType: 'positive' as const,
    icon: DollarSign,
  },
  {
    name: 'Active Users',
    value: '2,345',
    change: '+8%',
    changeType: 'positive' as const,
    icon: Users,
  },
  {
    name: 'Conversion Rate',
    value: '3.2%',
    change: '+2%',
    changeType: 'positive' as const,
    icon: TrendingUp,
  },
  {
    name: 'Page Views',
    value: '45,678',
    change: '-3%',
    changeType: 'negative' as const,
    icon: BarChart3,
  },
]

export default async function DashboardPage() {
  const session = await getAuthSession()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {session?.user?.name?.split(' ')[0] || 'there'}!
        </h1>
        <p className="mt-2 text-gray-600">
          Here&apos;s what&apos;s happening with your business today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.name}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p
                className={`text-xs ${
                  stat.changeType === 'positive'
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'New user signed up', email: 'john@example.com', time: '2 minutes ago' },
              { action: 'Payment received', email: '$99.00 from jane@example.com', time: '15 minutes ago' },
              { action: 'Subscription upgraded', email: 'mike@example.com to Pro', time: '1 hour ago' },
              { action: 'Support ticket resolved', email: 'Ticket #1234', time: '3 hours ago' },
              { action: 'New feature deployed', email: 'v2.1.0 released', time: '5 hours ago' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-primary-500" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.action}</p>
                  <p className="text-xs text-gray-500">{item.email}</p>
                </div>
                <span className="text-xs text-gray-400">{item.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
