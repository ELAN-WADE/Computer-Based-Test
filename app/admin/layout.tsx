import { AdminSidebar } from '@/components/cbt/admin-sidebar'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar className="fixed left-0 top-0 hidden lg:flex" />
      <main className="flex-1 lg:ml-60">
        {children}
      </main>
    </div>
  )
}
