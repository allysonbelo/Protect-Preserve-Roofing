function initMap() {
  const mapElement = document.getElementById('google-map');
  if (!mapElement) return;

  const locations = [
    {
      title: "Protect Preserve Roofing",
      lat: 28.0477494,
      lng: -82.0175041
    },
    {
      title: "Orlando Office",
      lat: 28.5466469,
      lng: -81.3969914
    },
    {
      title: "Bonifay Office",
      lat: 30.7652411,
      lng: -85.6838734
    }
  ];

  const map = new google.maps.Map(mapElement, {
    zoom: 6,
    center: { lat: 28.8, lng: -82.0 },
  });

  const bounds = new google.maps.LatLngBounds();
  const infoWindow = new google.maps.InfoWindow();

  locations.forEach(location => {
    const marker = new google.maps.Marker({
      position: { lat: location.lat, lng: location.lng },
      map,
      title: location.title
    });

    bounds.extend(marker.position);

    marker.addListener("click", () => {
      const mapsUrl = `https://www.google.com/maps?q=${location.lat},${location.lng}`;

      infoWindow.setContent(`
        <strong>${location.title}</strong><br>
        <a href="${mapsUrl}" target="_blank" rel="noopener">
          Abrir no Google Maps
        </a>
      `);

      infoWindow.open(map, marker);
    });
  });

  map.fitBounds(bounds);
}

window.initMap = initMap;
