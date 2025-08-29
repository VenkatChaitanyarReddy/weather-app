import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Temperature({ token }) {
    const [temperature, setTemperature] = useState(null);

    useEffect(() => {
        const fetchTemperature = async () => {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                const response = await axios.get(`http://localhost:5000/temperature?lat=${latitude}&lon=${longitude}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTemperature(response.data.temperature);
            });
        };
        fetchTemperature();
    }, [token]);

    return (
        <div>
            {temperature ? <h1>Current Temperature: {temperature} °C</h1> : <p>Loading...</p>}
        </div>
    );
}

export default Temperature;