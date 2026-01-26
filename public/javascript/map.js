if (coordinates) {
  mapboxgl.accessToken = mapToken;

  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates,
    zoom: 9,
  });

  map.addControl(new mapboxgl.NavigationControl());
  map.scrollZoom.disable();

  map.on("load", () => {
    map.setFog({});
  });

  new mapboxgl.Marker({ color: "red" })
    .setLngLat(coordinates)
    .addTo(map);
}
