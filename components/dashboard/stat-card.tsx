import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string
  delta: string
  positive?: boolean
  className?: string
}

export function StatCard({ label, value, delta, positive = true, className }: StatCardProps) {
  return (
    <Card className={cn('rounded-3xl border border-border/70 bg-card/70 p-5', className)}>
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      <div className="mt-3 flex items-end justify-between">
        <p className="font-display text-2xl font-semibold tracking-tight">{value}</p>
        <span
          className={cn(
            'rounded-full px-3 py-1 text-xs font-semibold',
            positive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
          )}
        >
          {delta}
        </span>
      </div>
    </Card>
  )
}
