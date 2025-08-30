
var map = L.map('map').setView([20.5937, 78.9629], 5); 

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

var locations = [
  { name: "Taj Mahal", coords: [27.1751, 78.0421], desc: "One of the 7 wonders of the world.", img: "assets/images/tajmahal.jpg" },
  { name: "Gateway of India", coords: [18.9220, 72.8347], desc: "Famous monument in Mumbai.", img: "assets/images/gateway.jpg" },
  { name: "Charminar", coords: [17.3616, 78.4747], desc: "Historic mosque in Hyderabad.", img: "assets/images/charminar.jpg" },
  { name: "India Gate", coords: [28.6129, 77.2295], desc: "War memorial in Delhi.", img: "assets/images/indiagate.jpg"},
  { name: "Mysore Palace", coords: [12.3052, 76.6552], desc: "Royal palace in Karnataka.", img: "assets/images/mysore.jpg" }
];

locations.forEach(loc => {
  L.marker(loc.coords).addTo(map)
    .bindPopup(`
      <div style="text-align:center;">
        <h3>${loc.name}</h3>
        <img src="${loc.img}" alt="${loc.name}" style="width:200px; border-radius:8px; margin-top:5px;" />
        <p>${loc.desc}</p>
      </div>
    `);
});

function searchLocation() {
  let input = document.getElementById("search").value.toLowerCase();
  let found = locations.find(loc => loc.name.toLowerCase().includes(input));

  if (found) {
    map.setView(found.coords, 10);
    L.popup()
      .setLatLng(found.coords)
      .setContent(`
        <div style="text-align:center;">
          <h3>${found.name}</h3>
          <img src="${found.img}" alt="${found.name}" style="width:200px; border-radius:8px; margin-top:5px;" />
          <p>${found.desc}</p>
        </div>
      `)
      .openOn(map);
  } else {
    alert("Location not found!");
  }
}
