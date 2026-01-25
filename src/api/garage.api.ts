import type { Car } from '../types/car';
const BASE_URL = 'http://127.0.0.1:3000';

export async function getCars(): Promise<Car[]> {
  const response = await fetch(`${BASE_URL}/garage`);
  if (!response.ok) throw new Error('Failed to fetch cars');
  return response.json();
}

export async function createCar(name: string, color: string): Promise<Car> {
  const response = await fetch(`${BASE_URL}/garage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, color }),
  });
  if (!response.ok) throw new Error('Failed to create car');
  return response.json();
}

export async function updateCar(id: number, name: string, color: string): Promise<Car> {
  const response = await fetch(`${BASE_URL}/garage/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, color }),
  });
  if (!response.ok) throw new Error('Failed to update car');
  return response.json();
}

export async function deleteCar(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/garage/${id}`, { method: 'DELETE' });
  if (!response.ok) throw new Error('Failed to delete car');
}