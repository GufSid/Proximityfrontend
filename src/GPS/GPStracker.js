import React, {useState, useEffect} from 'react';

/**
 * Custom hook to get the current geolocation of the user.
 * @returns {{
 *   latitude: number | null,
 *   longitude: number | null,
 *   loading: boolean,
 *   error: string | null,
 *   getLocation: () => void // Function to manually trigger location retrieval
 * }}
 */

export function GPStracker () {
    const [longitude, setlongitude] = useState (null);
    const [latitude, setlatitude] = useState (null);
    const [loading, setloading] = useState (false);
    const [error, seterror] = useState (null);
    const [watchId, setwatchID] = useState(null);

    const startWatching = () => {
        setloading(true);
        seterror(null);
        setlatitude (null);
        setlongitude (null);

        if (!navigator.geolocation){
            seterror ("browser not supporting GPS!");
            setloading = false;
            return;
        }

        if (watchId != null)
        {
            navigator.geolocation.clearWatch (watchId);
            setwatchID (null);
        }

        const id = navigator.geolocation.watchPosition(

        (position) => {
            setlatitude(position.coords.latitude);
            setlongitude(position.coords.longitude);
            setloading (false);
            seterror (null);
        },
        (err) => {
            seterror (err.message);
            setloading (false);
        },
        {enableHighAccurancy : true, timeout: 3000, maximumAge :0}
        );

        setwatchID (id);
    };

    const stopWatching = () => {

        if (watchId != null){
            navigator.geolocation.clearWatch (watchId);
            setwatchID (null);
            setloading (false);
            console.log ('Stop tracking location');
        }
    };

    useEffect(() => {
            startWatching ();
            return () => {
                stopWatching();
            };
        }, []);
    console.log('GPStracker: Current State - Latitude:', latitude, 'Longitude:', longitude, 'Loading:', loading, 'Error:', error, 'Watch ID:', watchId);

    return { latitude, longitude, loading, error, startWatching };

}

