<script>
  import { onMount, onDestroy } from 'svelte'
  import { mount, unmount } from 'svelte'
  import L from 'leaflet'
  import Marker from './Marker.svelte'
  import Icon from './Icon.svelte'

  export let height = '200px'
  export let center = [41.0082, 28.9784] // Istanbul coordinates
  export let zoom = 13
  export let markers = []
  export let showUserLocation = true

  let mapContainer
  let map
  let userMarker
  let isExpanded = false

  function toggleMapSize() {
    isExpanded = !isExpanded
    if (map) {
      setTimeout(() => {
        map.invalidateSize()
      }, 300)
    }
  }

  onMount(() => {
    // Initialize the map
    map = L.map(mapContainer).setView(center, zoom)

    // Add tile layer with location labels for business search
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)

    // Add custom overlay for emerald theme
    const customOverlay = L.tileLayer(
      'data:image/svg+xml;base64,' +
        btoa(`
      <svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
        <rect width="256" height="256" fill="rgba(16, 185, 129, 0.08)" opacity="0.3"/>
      </svg>
    `),
      {
        opacity: 0.3,
        maxZoom: 19,
      }
    ).addTo(map)

    // Add custom markers for businesses
    markers.forEach((marker) => {
      // Create a temporary div to render Marker component
      const tempDiv = document.createElement('div')
      const markerComponent = mount(Marker, {
        target: tempDiv,
        props: {
          category: marker.category,
          size: 'md',
        },
      })

      const customIcon = L.divIcon({
        className: 'business-marker',
        html: tempDiv.innerHTML,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      })

      const leafletMarker = L.marker([marker.lat, marker.lng], { icon: customIcon }).addTo(map)

      // Create enhanced popup content for business search
      const popupContent = `
        <div class="p-3 bg-gradient-to-br from-emerald-50 to-white min-w-[200px]">
          <h3 class="font-semibold text-sm text-emerald-900 mb-2">${marker.name}</h3>
          
          <div class="space-y-1 mb-3">
            <div class="flex items-center text-xs">
              <Icon name="map-pin" size="16" class="text-emerald-600 mr-1" />
              <span class="text-emerald-700">${marker.address}</span>
            </div>
            
            <div class="flex items-center text-xs">
              <Icon name="tag" size="16" class="text-emerald-600 mr-1" />
              <span class="text-emerald-700">${marker.category}</span>
            </div>
            
            ${
              marker.phone
                ? `
              <div class="flex items-center text-xs">
                <Icon name="phone" size="16" class="text-emerald-600 mr-1" />
                <a href="tel:${marker.phone}" class="text-emerald-800 hover:underline">${marker.phone}</a>
              </div>
            `
                : ''
            }
            
            ${
              marker.hours
                ? `
              <div class="flex items-center text-xs">
                <Icon name="clock" size="16" class="text-emerald-600 mr-1" />
                <span class="text-emerald-700">${marker.hours}</span>
              </div>
            `
                : ''
            }
          </div>
          
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <span class="text-amber-500 text-xs">⭐</span>
              <span class="text-xs ml-1 text-emerald-800 font-medium">${marker.rating}</span>
              ${marker.reviewCount ? `<span class="text-xs text-emerald-600 ml-1">(${marker.reviewCount})</span>` : ''}
            </div>
            
            <button onclick="window.open('https://maps.google.com/maps?daddr=${marker.lat},${marker.lng}', '_blank')" 
                    class="text-xs bg-emerald-600 text-white px-2 py-1 rounded hover:bg-emerald-700 transition-colors">
              Yol Tarifi
            </button>
          </div>
          
          ${
            marker.distance
              ? `
            <div class="mt-2 pt-2 border-t border-emerald-200">
              <span class="text-xs text-emerald-600 flex items-center"><Icon name="ruler" size="12" class="text-emerald-600 mr-1" /> Mesafe: ${marker.distance}</span>
            </div>
          `
              : ''
          }
        </div>
      `
      leafletMarker.bindPopup(popupContent)

      // Clean up the temporary component
      unmount(markerComponent)
    })

    // Get user location if enabled
    if (showUserLocation && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords

          // Add user location marker with emerald pulse animation
          const userLocationHtml = `
            <div class="relative">
              <div class="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-lg"></div>
              <div class="absolute top-0 left-0 w-4 h-4 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
            </div>
          `

          userMarker = L.marker([latitude, longitude], {
            icon: L.divIcon({
              className: 'user-location-marker',
              html: userLocationHtml,
              iconSize: [16, 16],
              iconAnchor: [8, 8],
            }),
          }).addTo(map)

          userMarker.bindPopup('Konumunuz')

          // Center map on user location
          map.setView([latitude, longitude], zoom)
        },
        (error) => {
          console.warn('Konum alınamadı:', error.message)
          // Fallback to default center if geolocation fails
          map.setView(center, zoom)
        },
        {
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 300000,
        }
      )
    }
  })

  onDestroy(() => {
    if (map) {
      map.remove()
    }
  })
</script>

<div class="relative w-full rounded-xl overflow-hidden ring-1 ring-emerald-200 shadow-sm transition-all duration-300" style="height: {isExpanded ? '70dvh' : height}" class:z-50={isExpanded}>
  <!-- Map overlay when not expanded -->
  {#if !isExpanded}
    <div class="absolute inset-0 z-10 bg-transparent cursor-pointer" onclick={toggleMapSize} onkeydown={(e) => e.key === 'Enter' && toggleMapSize()} role="button" tabindex="0" aria-label="Haritayı büyüt"></div>
  {/if}

  <!-- Map container -->
  <div bind:this={mapContainer} class="w-full h-full"></div>

  <!-- Collapse button when expanded -->
  {#if isExpanded}
    <button class="absolute bottom-4 right-4 z-[1000] w-10 h-10 bg-white rounded-full shadow-lg border border-emerald-200 flex items-center justify-center hover:bg-emerald-50 transition-colors" onclick={toggleMapSize} aria-label="Haritayı küçült">
      <Icon name="minimize" size={16} />
    </button>
  {/if}
</div>

<style>
  :global(.user-location-marker) {
    background: transparent !important;
    border: none !important;
  }

  :global(.business-marker) {
    background: transparent !important;
    border: none !important;
  }

  :global(.leaflet-popup-content-wrapper) {
    border-radius: 12px;
    font-size: 12px;
    border: 2px solid rgba(16, 185, 129, 0.2);
    box-shadow: 0 10px 25px rgba(16, 185, 129, 0.1);
    min-width: 220px;
    max-width: 300px;
  }

  :global(.leaflet-popup-content) {
    margin: 0 !important;
    line-height: 1.4;
  }

  :global(.leaflet-popup-tip) {
    background: linear-gradient(135deg, #ecfdf5 0%, #ffffff 100%);
  }

  /* Business popup button styling */
  :global(.leaflet-popup button) {
    font-family: inherit;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  :global(.leaflet-popup button:hover) {
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);
  }

  /* Hide Leaflet attribution and controls */
  :global(.leaflet-control-attribution) {
    display: none !important;
  }

  :global(.leaflet-control-zoom) {
    display: none !important;
  }

  /* Custom map styling */
  :global(.leaflet-container) {
    background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%);
    filter: contrast(1.1) saturate(0.9);
  }

  /* Hide all attributions and watermarks */
  :global(.leaflet-control-attribution),
  :global(.leaflet-bottom),
  :global(.leaflet-right) {
    display: none !important;
  }

  /* Custom tile styling to reduce harsh colors */
  :global(.leaflet-tile) {
    filter: sepia(10%) hue-rotate(90deg) saturate(0.8) brightness(1.1);
  }
</style>
