import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const icon = new L.Icon({
 iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
 shadowUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
 iconSize: [25, 41],
 iconAnchor: [12, 41]
});

export default function MapView({locations}){

 return(
  <MapContainer center={[17.385044,78.486671]} zoom={11} style={{height:"400px",width:"100%"}}>

   <TileLayer
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
   />

   {locations.map((loc,i)=>(
    <Marker key={i} position={[loc.lat,loc.lng]} icon={icon}>
     <Popup>
      {loc.name}<br/>
      {loc.city}
     </Popup>
    </Marker>
   ))}

  </MapContainer>
 );
}
