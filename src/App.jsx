// src/App.jsx
import React from 'react';
import ActivityFeed from './ActivityFeed';

export default function App() {
  // sample activities (timestamp in ISO)
  const activities = [
    { id: 'a1', type: 'post', user: 'Anu', title: 'New Rooftop Install', body: 'Completed 5kW install at Coimbatore', timestamp: new Date().toISOString() },
    { id: 'a2', type: 'comment', user: 'Ramesh', postTitle: 'New Rooftop Install', comment: 'Great work!', timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString() }, // 2 hours ago
    { id: 'a3', type: 'like', user: 'Priya', postTitle: 'Solar Benefits 101', timestamp: new Date(Date.now() - 30 * 3600 * 1000).toISOString() }, // 30 hours ago
    { id: 'a4', type: 'follow', user: 'Kumar', target: 'Anu', timestamp: new Date(Date.now() - 8 * 3600 * 1000).toISOString() }, // 8 hours ago
    { id: 'a5', type: 'unknown', user: 'Bot', timestamp: new Date().toISOString() }, // unknown type → fallback
  ];

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui, sans-serif', maxWidth: 900, margin: '0 auto' }}>
      <h1>User Activity Feed</h1>
      <ActivityFeed activities={activities} />
    </div>
  );
}
