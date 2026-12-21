import { useEffect, useRef } from 'react'
import {
  Map as MapLibreMap,
  NavigationControl,
  Popup,
  setWorkerUrl,
} from 'maplibre-gl'
import type {
  ExpressionSpecification,
  GeoJSONSource,
  MapGeoJSONFeature,
} from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { Unit } from '../types'
import { cssToken } from '../unitStatus'
import { unitsToGeoJSON } from '../utils/unitsToGeoJSON'

setWorkerUrl(workerUrl)

type LngLat = [number, number]

type MapProps = {
  className?: string
  units?: Unit[]
  selectedUnitId?: number | null
  onSelectUnit?: (id: number | null) => void
  center?: LngLat
  zoom?: number
}

const DEFAULT_CENTER: LngLat = [-117.6, 35.4]
const DEFAULT_ZOOM = 7.5
const STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty'
const UNITS_SOURCE = 'units'
const UNITS_LAYER = 'units-circles'

function circlePaint(selectedUnitId: number | null): {
  'circle-radius': ExpressionSpecification
  'circle-color': ExpressionSpecification
  'circle-stroke-width': ExpressionSpecification
  'circle-stroke-color': string
} {
  const selectedId = selectedUnitId ?? -1
  const isSelected: ExpressionSpecification = [
    '==',
    ['to-number', ['get', 'id']],
    selectedId,
  ]

  return {
    'circle-radius': ['case', isSelected, 12, 8],
    'circle-color': ['get', 'statusColor'],
    'circle-stroke-width': ['case', isSelected, 4, 2],
    'circle-stroke-color': cssToken('--map-marker-stroke'),
  }
}

function applyCirclePaint(map: MapLibreMap, selectedUnitId: number | null) {
  if (!map.getLayer(UNITS_LAYER)) return
  const paint = circlePaint(selectedUnitId)
  map.setPaintProperty(UNITS_LAYER, 'circle-radius', paint['circle-radius'])
  map.setPaintProperty(UNITS_LAYER, 'circle-color', paint['circle-color'])
  map.setPaintProperty(
    UNITS_LAYER,
    'circle-stroke-width',
    paint['circle-stroke-width'],
  )
  map.setPaintProperty(
    UNITS_LAYER,
    'circle-stroke-color',
    paint['circle-stroke-color'],
  )
}

export function Map({
  className,
  units = [],
  selectedUnitId = null,
  onSelectUnit,
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
}: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const popupRef = useRef<Popup | null>(null)
  const unitsRef = useRef(units)
  const selectedUnitIdRef = useRef(selectedUnitId)
  const onSelectUnitRef = useRef(onSelectUnit)

  useEffect(() => {
    unitsRef.current = units
  }, [units])

  useEffect(() => {
    selectedUnitIdRef.current = selectedUnitId
  }, [selectedUnitId])

  useEffect(() => {
    onSelectUnitRef.current = onSelectUnit
  }, [onSelectUnit])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const map = new MapLibreMap({
      container,
      style: STYLE_URL,
      center,
      zoom,
    })
    mapRef.current = map

    map.addControl(new NavigationControl(), 'top-right')

    const popup = new Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 12,
    })
    popupRef.current = popup

    const drawUnits = () => {
      const source = map.getSource(UNITS_SOURCE) as GeoJSONSource | undefined
      const data = unitsToGeoJSON(unitsRef.current)
      if (source) {
        source.setData(data)
        applyCirclePaint(map, selectedUnitIdRef.current)
        return
      }

      map.addSource(UNITS_SOURCE, {
        type: 'geojson',
        data,
      })
      map.addLayer({
        id: UNITS_LAYER,
        type: 'circle',
        source: UNITS_SOURCE,
        paint: circlePaint(selectedUnitIdRef.current),
      })
    }

    map.on('load', drawUnits)

    map.on('mouseenter', UNITS_LAYER, () => {
      map.getCanvas().style.cursor = 'pointer'
    })

    map.on('mouseleave', UNITS_LAYER, () => {
      map.getCanvas().style.cursor = ''
      popup.remove()
    })

    map.on('mousemove', UNITS_LAYER, (event) => {
      const feature = event.features?.[0] as MapGeoJSONFeature | undefined
      if (!feature || feature.geometry.type !== 'Point') return

      const name = String(feature.properties?.name ?? '')
      const minSupply = Number(feature.properties?.minSupply ?? 0)
      popup
        .setLngLat(feature.geometry.coordinates as LngLat)
        .setText(`${name} · ${minSupply}% remaining`)
        .addTo(map)
    })

    map.on('click', (event) => {
      const feature = map.queryRenderedFeatures(event.point, {
        layers: [UNITS_LAYER],
      })[0]
      if (!feature) {
        onSelectUnitRef.current?.(null)
        return
      }

      const id = Number(feature.properties?.id ?? feature.id)
      if (Number.isFinite(id)) {
        onSelectUnitRef.current?.(id)
      }
    })

    return () => {
      popup.remove()
      popupRef.current = null
      map.remove()
      mapRef.current = null
    }
    // Initialize once; later unit updates go through setData.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map?.isStyleLoaded()) return
    const source = map.getSource(UNITS_SOURCE) as GeoJSONSource | undefined
    source?.setData(unitsToGeoJSON(units))
  }, [units])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    applyCirclePaint(map, selectedUnitId)
  }, [selectedUnitId])

  useEffect(() => {
    const container = containerRef.current
    const map = mapRef.current
    if (!container || !map) return

    const observer = new ResizeObserver(() => {
      map.resize()
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return <div ref={containerRef} className={className} />
}
