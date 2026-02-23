import axios from 'axios';
import { Station } from './types';

const API_URL = 'http://localhost:3001/api/stations';

export const stationService = {
  getStations: (): Promise<Station[]> => 
    axios.get(API_URL).then(res => res.data),
  
  createStation: (station: Omit<Station, 'id'>): Promise<Station> => 
    axios.post(API_URL, station).then(res => res.data),
  
  updateStation: (id: number, station: Partial<Station>): Promise<Station> => 
    axios.put(`${API_URL}/${id}`, station).then(res => res.data),
  
  deleteStation: (id: number): Promise<void> => 
    axios.delete(`${API_URL}/${id}`).then(res => res.data)
};
