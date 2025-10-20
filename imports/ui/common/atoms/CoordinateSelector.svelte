<script lang="ts">
  import { onMount, onDestroy } from 'svelte'
  import L from 'leaflet'
  import Icon from './Icon.svelte'

  interface IProps {
    lat: number
    lng: number
    onCoordinatesChange: (lat: number, lng: number) => void
    height?: string
    errors?: Record<string, string>
    path?: string
  }

  let { lat = $bindable(), lng = $bindable(), onCoordinatesChange, height = '200px', errors, path = 'coordinates' }: IProps = $props()

  let mapContainer: HTMLDivElement
  let map: L.Map
  let marker: L.Marker
  let isExpanded = $state(false)
  let isWaitingForLocation = $state(false)

  // Check if coordinates are default (0,0) or Istanbul default
  $effect(() => {
    isWaitingForLocation = lat === 0 && lng === 0
  })

  function toggleMapSize() {
    isExpanded = !isExpanded
    if (map) {
      setTimeout(() => {
        map.invalidateSize()
      }, 300)
    }
  }

  function updateMarker(lat: number, lng: number) {
    if (marker) {
      marker.setLatLng([lat, lng])
    } else {
      // Create marker
      const markerHtml = `
        <div class="relative">
          <div class="w-6 h-6 bg-emerald-500 rounded-full border-2 border-white shadow-lg"></div>
          <div class="absolute top-0 left-0 w-6 h-6 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
        </div>
      `

      marker = L.marker([lat, lng], {
        icon: L.divIcon({
          className: 'coordinate-marker',
          html: markerHtml,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        }),
        draggable: true,
      }).addTo(map)

      // Handle marker drag
      marker.on('dragend', (e: L.DragEndEvent) => {
        const newLat = e.target.getLatLng().lat
        const newLng = e.target.getLatLng().lng
        lat = newLat
        lng = newLng
        isWaitingForLocation = false
        onCoordinatesChange(newLat, newLng)
      })
    }
  }

  onMount(() => {
    console.log('CoordinateSelector: Initializing map with coordinates:', lat, lng)
    console.log('CoordinateSelector: Container element:', mapContainer)
    console.log('CoordinateSelector: Container dimensions:', mapContainer?.offsetWidth, mapContainer?.offsetHeight)

    // Initialize the map with current coordinates
    map = L.map(mapContainer).setView([lat, lng], 13)
    console.log('CoordinateSelector: Map initialized')

    // Add tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)
    console.log('CoordinateSelector: Tile layer added')

    // Custom overlay removed for better visibility

    // Add initial marker
    updateMarker(lat, lng)

    // Ensure map is centered on the initial coordinates
    setTimeout(() => {
      console.log('CoordinateSelector: Centering map on', lat, lng)
      map.invalidateSize()
      map.setView([lat, lng], 13)
    }, 100)

    // Handle map clicks
    map.on('click', (e: L.LeafletMouseEvent) => {
      const newLat = e.latlng.lat
      const newLng = e.latlng.lng
      lat = newLat
      lng = newLng
      isWaitingForLocation = false
      updateMarker(newLat, newLng)
      onCoordinatesChange(newLat, newLng)
    })

    // Get user location
    if (navigator.geolocation) {
      console.log('CoordinateSelector: Requesting user location...')
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          console.log('CoordinateSelector: User location received:', latitude, longitude)
          lat = latitude
          lng = longitude
          isWaitingForLocation = false
          // Center map on user location with a slight delay to ensure tiles are loaded
          setTimeout(() => {
            console.log('CoordinateSelector: Centering map on user location')
            map.invalidateSize()
            map.setView([latitude, longitude], 15)
            updateMarker(latitude, longitude)
            onCoordinatesChange(latitude, longitude)
          }, 200)
        },
        (error) => {
          console.warn('CoordinateSelector: Konum alınamadı:', error.message)
          // If geolocation fails, ensure map is centered on initial coordinates
          setTimeout(() => {
            console.log('CoordinateSelector: Falling back to initial coordinates')
            map.invalidateSize()
            map.setView([lat, lng], 13)
          }, 200)
        },
        {
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 300000,
        }
      )
    } else {
      console.log('CoordinateSelector: Geolocation not available, using initial coordinates')
      // If geolocation is not available, ensure map is centered on initial coordinates
      setTimeout(() => {
        map.invalidateSize()
        map.setView([lat, lng], 13)
      }, 200)
    }
  })

  function selectLocation() {
    isWaitingForLocation = false
    toggleMapSize()
  }

  onDestroy(() => {
    if (map) {
      map.remove()
    }
  })
</script>

<div class="space-y-2">
  <label for="coordinate-selector" class="block text-sm font-medium text-gray-700"> Konum Seçimi </label>

  <div class="relative w-full rounded-xl overflow-hidden ring-1 ring-emerald-200 shadow-sm transition-all duration-300" style="height: {isExpanded ? '40dvh' : height}" class:z-50={isExpanded}>
    <!-- Waiting for location overlay -->
    {#if isWaitingForLocation}
      <div class="absolute inset-0 z-20 bg-gradient-to-br from-emerald-50 to-white flex flex-col items-center justify-center p-6">
        <div class="animate-spin w-8 h-8 border-3 border-emerald-200 border-t-emerald-500 rounded-full mb-4"></div>
        <h3 class="text-lg font-semibold text-emerald-800 mb-2">Konum Bekleniyor</h3>
        <p class="text-sm text-emerald-600 text-center mb-4">Mevcut konumunuz alınıyor veya haritadan bir konum seçin</p>
        <div class="flex items-center gap-2 text-xs text-emerald-500">
          <Icon name="map-pin" size={14} />
          <a href={'#'} onclick={selectLocation}>Konum seç</a>
        </div>
      </div>
    {/if}

    <!-- Map overlay when not expanded -->
    {#if !isExpanded && !isWaitingForLocation}
      <div class="absolute inset-0 z-10 bg-transparent cursor-pointer" onclick={toggleMapSize} onkeydown={(e) => e.key === 'Enter' && toggleMapSize()} role="button" tabindex="0" aria-label="Haritayı büyüt"></div>
    {/if}

    <!-- Map container -->
    <div bind:this={mapContainer} id="coordinate-selector" class="coordinate-selector w-full h-full"></div>

    <!-- Collapse button when expanded -->
    {#if isExpanded}
      <button class="absolute bottom-4 right-4 z-[1000] w-10 h-10 bg-white rounded-full shadow-lg border border-emerald-200 flex items-center justify-center hover:bg-emerald-50 transition-colors" onclick={toggleMapSize} aria-label="Haritayı küçült">
        <Icon name="minimize" size={16} />
      </button>
    {/if}
  </div>

  <!-- Coordinates display -->
  <div class="flex items-center gap-2 text-xs text-gray-600">
    <Icon name="map-pin" size={14} />
    <span>Lat: {lat.toFixed(6)}, Lng: {lng.toFixed(6)}</span>
  </div>

  {#if errors?.[path]}
    <p class="text-red-500 text-xs mt-1">{errors[path]}</p>
  {/if}
</div>

<style>
  :global(.coordinate-marker) {
    background: transparent !important;
    border: none !important;
  }

  :global(.leaflet-control-attribution) {
    display: none !important;
  }

  :global(.leaflet-control-zoom) {
    display: none !important;
  }

  :global(.leaflet-container) {
    background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%);
    filter: contrast(1.1) saturate(0.9);
  }

  :global(.leaflet-tile) {
    filter: sepia(10%) hue-rotate(90deg) saturate(0.8) brightness(1.1);
  }
</style>
