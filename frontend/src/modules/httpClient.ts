import axios from 'axios';

// Create basic axios instance
export const httpClient = axios.create({
  baseURL: 'http://localhost:8080/api', // Configure based on environment in real app
  headers: {
    'Content-Type': 'application/json',
  },
});
