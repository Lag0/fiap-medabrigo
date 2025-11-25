'use client'

import { Loader2 } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useMemo } from 'react'

type BaseLeafletMapProps = React.ComponentProps<
  typeof import('./map').LeafletMap
>

type LeafletMapClientProps = BaseLeafletMapProps & {
  className?: string
}

const DEFAULT_CLASSNAME =
  'w-full h-[500px] bg-muted animate-pulse rounded-lg flex items-center justify-center'

export function LeafletMapClient({
  className = DEFAULT_CLASSNAME,
  ...props
}: LeafletMapClientProps) {
  const DynamicLeafletMap = useMemo(
    () =>
      dynamic(() => import('./map').then((mod) => mod.LeafletMap), {
        ssr: false,
        loading: () => (
          <div className={className}>
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ),
      }),
    [className],
  )

  return <DynamicLeafletMap {...props} />
}
