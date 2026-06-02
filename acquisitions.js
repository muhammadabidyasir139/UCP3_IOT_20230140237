import Chart from 'chart.js/auto';

async function fetchData() {
    try {
        const response = await fetch('http://ai.suryaformosa.com/datasensortwoloc.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.warn('Fetch failed, using fallback data', error);
        return {
          "year": "2023",
          "datasensorreport": [
            {
              "institute": "University of Muhammadiyah Yogyakarta",
              "faculty": "Engineering",
              "major": "Information Technology",
              "sensordata": [
                { "sensor_id": "1", "timestamp": "2023-05-1T10:15:00Z", "temperature": 25.6, "humidity": 60.2, "pressure": 1013.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-1T10:15:02Z", "temperature": 26.6, "humidity": 61.2, "pressure": 1014.7, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-2T10:15:04Z", "temperature": 27.6, "humidity": 62.2, "pressure": 1015.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-2T11:15:06Z", "temperature": 28.6, "humidity": 63.2, "pressure": 1016.3, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-3T10:15:08Z", "temperature": 29.6, "humidity": 64.2, "pressure": 1017.4, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-3T10:15:10Z", "temperature": 30.6, "humidity": 65.2, "pressure": 1011.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-4T10:15:12Z", "temperature": 25.8, "humidity": 60.5, "pressure": 1012.4, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-4T10:15:14Z", "temperature": 26.9, "humidity": 61.6, "pressure": 1017.5, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-5T10:15:16Z", "temperature": 27.8, "humidity": 61.8, "pressure": 1018.3, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-5T10:15:18Z", "temperature": 29.6, "humidity": 62.9, "pressure": 1013.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-6T10:15:20Z", "temperature": 25.3, "humidity": 60.9, "pressure": 1013.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-6T10:15:22Z", "temperature": 29.8, "humidity": 61.9, "pressure": 1011.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-7T10:15:24Z", "temperature": 29.8, "humidity": 68.9, "pressure": 1011.7, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-7T10:15:26Z", "temperature": 26.8, "humidity": 63.9, "pressure": 1011.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-8T10:15:28Z", "temperature": 24.8, "humidity": 62.5, "pressure": 1013.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-8T10:15:30Z", "temperature": 26.8, "humidity": 68.5, "pressure": 1014.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-9T10:15:32Z", "temperature": 29.8, "humidity": 69.5, "pressure": 1021.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-9T10:15:34Z", "temperature": 26.9, "humidity": 64.5, "pressure": 1113.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-10T10:15:36Z", "temperature": 26.9, "humidity": 63.5, "pressure": 1018.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-10T10:15:38Z", "temperature": 28.9, "humidity": 60.5, "pressure": 1015.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-11T10:15:40Z", "temperature": 28.3, "humidity": 61.5, "pressure": 1018.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-11T10:15:42Z", "temperature": 30.3, "humidity": 67.5, "pressure": 1020.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-12T10:15:44Z", "temperature": 35.3, "humidity": 69.5, "pressure": 1027.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-12T10:15:46Z", "temperature": 36.6, "humidity": 64.7, "pressure": 1022.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-13T10:15:48Z", "temperature": 36.6, "humidity": 64.7, "pressure": 1022.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-13T10:15:50Z", "temperature": 35.6, "humidity": 62.7, "pressure": 1032.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-14T10:15:52Z", "temperature": 37.6, "humidity": 64.7, "pressure": 1042.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-14T10:15:54Z", "temperature": 30.6, "humidity": 60.7, "pressure": 1052.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" },
                { "sensor_id": "1", "timestamp": "2023-05-15T10:15:56Z", "temperature": 29.6, "humidity": 64.7, "pressure": 1042.2, "location": { "latitude": 37.7749, "longitude": -120.4194 }, "status": "active" },
                { "sensor_id": "2", "timestamp": "2023-05-15T10:15:58Z", "temperature": 28.6, "humidity": 62.7, "pressure": 1035.2, "location": { "latitude": 20.6650, "longitude": -200.5321 }, "status": "active" }
              ]
            }
          ]
        };
    }
}

(async function() {
    const jsonData = await fetchData();
    const sensorData = jsonData.datasensorreport[0].sensordata;
    
    const sensor1Data = sensorData.filter(d => d.sensor_id === "1");
    const sensor2Data = sensorData.filter(d => d.sensor_id === "2");
    
    const labels = sensor1Data.map(item => {
        const date = new Date(item.timestamp);
        return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    });
    
    Chart.defaults.color = '#333333';
    Chart.defaults.font.family = 'sans-serif';
    
    const commonOptions = {
        responsive: true,
        animation: false,
        hover: {
            mode: null
        },
        interaction: {
            mode: 'index',
            intersect: false,
        },
        plugins: {
            legend: { 
                labels: { 
                    color: '#000000', 
                    usePointStyle: false,
                    padding: 20
                } 
            },
            tooltip: {
                enabled: false
            }
        },
        scales: {
            x: { 
                grid: { color: '#e5e5e5' }, 
                ticks: { color: '#000000' } 
            },
            y: { 
                grid: { color: '#e5e5e5' }, 
                ticks: { color: '#000000' } 
            }
        }
    };
    
    new Chart(document.getElementById('temperatureChart'), {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Sensor 1 (Location 1)',
                    data: sensor1Data.map(d => d.temperature),
                    borderColor: '#ff0000',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false
                },
                {
                    label: 'Sensor 2 (Location 2)',
                    data: sensor2Data.map(d => d.temperature),
                    borderColor: '#0000ff',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false
                }
            ]
        },
        options: { 
            ...commonOptions, 
            plugins: { 
                ...commonOptions.plugins, 
                title: { 
                    display: true, 
                    text: 'Temperature Comparison (°C)', 
                    color: '#000000',
                    font: { size: 16, weight: 'normal' },
                    padding: { bottom: 20 }
                } 
            } 
        }
    });

    new Chart(document.getElementById('humidityChart'), {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Sensor 1 (Location 1)',
                    data: sensor1Data.map(d => d.humidity),
                    borderColor: '#008000',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false
                },
                {
                    label: 'Sensor 2 (Location 2)',
                    data: sensor2Data.map(d => d.humidity),
                    borderColor: '#ff8c00',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false
                }
            ]
        },
        options: { 
            ...commonOptions, 
            plugins: { 
                ...commonOptions.plugins, 
                title: { 
                    display: true, 
                    text: 'Humidity Comparison (%)', 
                    color: '#000000',
                    font: { size: 16, weight: 'normal' },
                    padding: { bottom: 20 }
                } 
            } 
        }
    });

    new Chart(document.getElementById('pressureChart'), {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Sensor 1 (Location 1)',
                    data: sensor1Data.map(d => d.pressure),
                    borderColor: '#800080',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false
                },
                {
                    label: 'Sensor 2 (Location 2)',
                    data: sensor2Data.map(d => d.pressure),
                    borderColor: '#00ced1',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 0,
                    fill: false
                }
            ]
        },
        options: { 
            ...commonOptions, 
            plugins: { 
                ...commonOptions.plugins, 
                title: { 
                    display: true, 
                    text: 'Pressure Comparison (hPa)', 
                    color: '#000000',
                    font: { size: 16, weight: 'normal' },
                    padding: { bottom: 20 }
                } 
            } 
        }
    });

})();
