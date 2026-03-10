'use client'

import { useState } from 'react'
import { Link } from '@/i18n/navigation'
import { useSession } from 'next-auth/react'
import { Package, Calendar, Clock, ArrowRight, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { LoginDialog, RegisterDialog } from '@/components/auth'
import { getOrdersByEmail, orderStatusConfig } from '@/server/data/orders'
import type { Order } from '@/types/order'

function OrderCard({ order }: { order: Order }) {
  const statusConfig = orderStatusConfig[order.status]
  
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <p className="text-sm text-muted-foreground">Order Number</p>
          <p className="font-semibold text-lg">{order.orderNumber}</p>
        </div>
        <Badge className={statusConfig.color}>{statusConfig.label}</Badge>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Ordered:</span>
          <span>{formatDate(order.createdAt)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">Delivery:</span>
          <span>{formatDate(order.deliveryDate)}</span>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
            </p>
            <p className="font-semibold">${order.total.toFixed(2)}</p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/orders/${order.id}`}>
              View Details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

function SignInPrompt() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)

  return (
    <div className="text-center py-16">
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary/50 flex items-center justify-center">
        <User className="h-10 w-10 text-muted-foreground" />
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
        Sign in to view your orders
      </h1>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
        Track your deliveries, view order history, and reorder your favorite arrangements.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button onClick={() => setLoginOpen(true)}>
          Sign In
        </Button>
        <Button variant="outline" onClick={() => setRegisterOpen(true)}>
          Create Account
        </Button>
      </div>

      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onSwitchToRegister={() => setRegisterOpen(true)}
      />
      <RegisterDialog
        open={registerOpen}
        onOpenChange={setRegisterOpen}
        onSwitchToLogin={() => setLoginOpen(true)}
      />
    </div>
  )
}

function EmptyOrders() {
  return (
    <div className="text-center py-16">
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary/50 flex items-center justify-center">
        <Package className="h-10 w-10 text-muted-foreground" />
      </div>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        No orders yet
      </h2>
      <p className="text-muted-foreground mb-6">
        When you place an order, it will appear here.
      </p>
      <Button asChild>
        <Link href="/shop">Browse Our Collection</Link>
      </Button>
    </div>
  )
}

export default function OrdersPage() {
  const { data: session, status } = useSession()

  // Loading state
  if (status === 'loading') {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="animate-pulse">
          <div className="h-10 bg-secondary rounded w-48 mb-8" />
          <div className="space-y-4">
            <div className="h-40 bg-secondary rounded" />
            <div className="h-40 bg-secondary rounded" />
          </div>
        </div>
      </div>
    )
  }

  // Not authenticated
  if (!session?.user) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12">
        <SignInPrompt />
      </div>
    )
  }

  // Get user's orders
  const orders = getOrdersByEmail(session.user.email ?? '')

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            My Orders
          </h1>
          <p className="text-muted-foreground mt-1">
            View and track your orders
          </p>
        </div>

        {orders.length === 0 ? (
          <EmptyOrders />
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
