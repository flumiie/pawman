"use client"

import { Suspense, lazy } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { BaseLayout } from "@/components/layouts/base-layout"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const sections = [
  {
    key: "account",
    label: "Account",
    Component: lazy(() => import("@/app/settings/account/page")),
  },
  {
    key: "billing",
    label: "Billing",
    Component: lazy(() => import("@/app/settings/billing/page")),
  },
  {
    key: "appearance",
    label: "Appearance",
    Component: lazy(() => import("@/app/settings/appearance/page")),
  },
  {
    key: "notifications",
    label: "Notifications",
    Component: lazy(() => import("@/app/settings/notifications/page")),
  },
  {
    key: "connections",
    label: "Connections",
    Component: lazy(() => import("@/app/settings/connections/page")),
  },
] as const

export default function SettingsPage() {
  const navigate = useNavigate()
  const { tab } = useParams()
  const active = sections.some((s) => s.key === tab) ? tab : sections[0].key
  const ActiveSection = sections.find((s) => s.key === active)!.Component

  return (
    <BaseLayout title="Settings">
      <>
        <Tabs
          value={active}
          onValueChange={(v) => navigate(`/settings/${v}`, { replace: true })}
        >
          <TabsList>
            {sections.map((s) => (
              <TabsTrigger key={s.key} value={s.key}>
                {s.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Suspense fallback={null}>
          <ActiveSection key={active} />
        </Suspense>
      </>
    </BaseLayout>
  )
}
