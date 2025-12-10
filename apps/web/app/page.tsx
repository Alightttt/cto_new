'use client';

import { useState, useEffect } from 'react';
import { ApiResponse, User, HealthCheck } from '@fullstack-monorepo/shared';

export default function HomePage() {
  const [health, setHealth] = useState<HealthCheck | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch health check
      const healthResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/health`);
      const healthData: ApiResponse<HealthCheck> = await healthResponse.json();
      
      if (healthData.success) {
        setHealth(healthData.data!);
      }

      // Fetch users
      const usersResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/users`);
      const usersData: ApiResponse<User[]> = await usersResponse.json();
      
      if (usersData.success) {
        setUsers(usersData.data!);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createUser = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      });

      const data: ApiResponse<User> = await response.json();
      
      if (data.success) {
        setUsers(prev => [data.data!, ...prev]);
        (event.target as HTMLFormElement).reset();
      } else {
        setError(data.error || 'Failed to create user');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <main>
      <div style={{ marginBottom: '40px' }}>
        <h2>API Health Status</h2>
        {health && (
          <div style={{ 
            padding: '15px', 
            border: '1px solid #ddd', 
            borderRadius: '5px',
            backgroundColor: health.status === 'ok' ? '#d4edda' : '#f8d7da'
          }}>
            <p><strong>Status:</strong> {health.status.toUpperCase()}</p>
            <p><strong>Version:</strong> {health.version}</p>
            <p><strong>Uptime:</strong> {Math.round(health.uptime)} seconds</p>
            <p><strong>Timestamp:</strong> {new Date(health.timestamp).toLocaleString()}</p>
          </div>
        )}
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2>Create User</h2>
        <form onSubmit={createUser} style={{ marginBottom: '20px' }}>
          <div style={{ marginBottom: '10px' }}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              style={{ padding: '8px', marginRight: '10px' }}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              style={{ padding: '8px', marginRight: '10px' }}
            />
            <button type="submit" style={{ padding: '8px 15px' }}>
              Create User
            </button>
          </div>
        </form>
      </div>

      <div>
        <h2>Users ({users.length})</h2>
        {error && (
          <div style={{ 
            padding: '10px', 
            marginBottom: '20px', 
            backgroundColor: '#f8d7da', 
            color: '#721c24',
            border: '1px solid #f5c6cb',
            borderRadius: '5px'
          }}>
            {error}
          </div>
        )}
        <button onClick={fetchData} style={{ marginBottom: '20px', padding: '8px 15px' }}>
          Refresh
        </button>
        {users.length === 0 ? (
          <p>No users found. Create one above!</p>
        ) : (
          <div style={{ display: 'grid', gap: '15px' }}>
            {users.map((user) => (
              <div key={user.id} style={{ 
                padding: '15px', 
                border: '1px solid #ddd', 
                borderRadius: '5px',
                backgroundColor: '#f9f9f9'
              }}>
                <h3>{user.name}</h3>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Created:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}