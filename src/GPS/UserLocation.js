import React from 'react';
import { GPStracker } from './GPStracker';

export function UserLocation (){

   const {latitude, longitude, loading, error, getLocation} = GPStracker ();
   if (loading) {
           return <p>Loading location...</p>;
       }

       if (error) {
           return (
               <div>
                   <p style={{ color: 'red' }}>Error: {error}</p>
                   <button onClick={getLocation}>Try Again</button>
               </div>
           );
       }

       if (latitude && longitude) {
           return (
               <div>
                   <p>Latitude: {latitude}</p>
                   <p>Longitude: {longitude}</p>
                   <button onClick={getLocation}>Refresh Location</button>
               </div>
           );
       }

       // Initial state before location is fetched or if no error/loading
       return (
           <div>
               <p>Click the button to get your location.</p>
               <button onClick={getLocation}>Get My Location</button>
           </div>
       );

}