import { useState } from "react";

export function NearbySearch() {
  const [list, setList] = useState([]);
  const radius = 10; // km (or whatever your backend expects)

  const findNearby = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latitude = pos.coords.latitude;
        const longitude = pos.coords.longitude;

        fetch(
          `http://localhost:8080/proximity/v1/proximity-search?latitude=${latitude}&longitude=${longitude}&radius=${radius}`
        )
          .then(res => {
            console.log ("Response status : ", res.status);
            return res.json();
          })
          .then(data => {
            console.log ("Data : ", data);
            setList(data);
          })
          .catch((err) => console.error("Fetch error :", err));
      },
      (err) => {
        console.error("Location error", err);
      }
    );
  };

  return (
    <div>
      <button onClick={findNearby}>
        Find Nearby Restaurants
      </button>

      <ul>
        {list.map((r) => (
          <li key={r._id}>Address : {r.address}, Business: {r.business}</li>
        ))}
      </ul>
    </div>
  );
}



