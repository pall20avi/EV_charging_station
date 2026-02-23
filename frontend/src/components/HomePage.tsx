import React, { useState, useEffect } from 'react';
import { stationService } from '../utils/api';
import { Station } from '../utils/types';

const HomePage: React.FC = () => {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [counter, setCounter] = useState(0);

  const fetchStations = async () => {
    try {
      const data = await stationService.getStations();
      setStations(data);
    } catch (error) {
      console.error('Failed to load stations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStations();
    
    const interval = setInterval(() => {
      fetchStations();
      setCounter(c => c + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStatusClass = (status: string) => {
    return status === 'Operational' ? 'bg-success' : 'bg-danger';
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" style={{width: '3rem', height: '3rem'}}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3">
          <i className="bi bi-ev-station text-primary me-2"></i>
          All Stations ({stations.length})
        </h1>
        <div className="text-success h5">
          Live: {counter}s
        </div>
      </div>

      <div className="row g-4">
        {stations.map(station => (
          <div className="col-lg-4 col-md-6" key={station.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{station.stationName}</h5>
                
                <span className={`badge ${getStatusClass(station.status)} mb-3`}>
                  {station.status}
                </span>

                <div className="mb-3">
                  <i className="bi bi-geo-alt me-2"></i>
                  <strong>{station.address}</strong>
                  <br />
                  <small className="text-muted">
                    PIN: {station.pincode} | {station.connector}
                  </small>
                </div>

                <div className="d-grid gap-2">
                  <a 
                    href={station.locationUrl} 
                    target="_blank" 
                    className="btn btn-outline-primary btn-sm"
                  >
                    <i className="bi bi-geo me-1"></i>
                    Open Location
                  </a>
                  <a 
                    href={`/edit/${station.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    <i className="bi bi-pencil me-1"></i>
                    Edit
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
