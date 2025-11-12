// src/ActivityFeed.jsx
import React, { useState } from 'react';
import ActivityItem from './components/ActivityItem';

export default function ActivityFeed({ activities }) {
  const [showRecentOnly, setShowRecentOnly] = useState(false);

  if (!activities || !Array.isArray(activities)) return null;

  // helper: check if timestamp is within last 24 hours
  const isLast24Hours = (iso) => {
    const ms = Date.now() - new Date(iso).getTime();
    return ms >= 0 && ms <= 24 * 60 * 60 * 1000;
  };

  // apply optional filter before mapping
  const toShow = showRecentOnly ? activities.filter((a) => isLast24Hours(a.timestamp)) : activities;

  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={showRecentOnly}
            onChange={(e) => setShowRecentOnly(e.target.checked)}
          />
          <span>Show last 24 hours only</span>
        </label>
        <div style={{ marginLeft: 'auto', color: '#6b7280' }}>
          Showing {toShow.length} of {activities.length}
        </div>
      </div>

      <div style={{ display: 'grid', gap: 10 }}>
        {toShow.length === 0 ? (
          <div style={{ padding: 12, borderRadius: 8, border: '1px dashed #e5e7eb' }}>
            No activities to show.
          </div>
        ) : (
          toShow.map((activity) => <ActivityItem key={activity.id} activity={activity} />)
        )}
      </div>
    </div>
  );
}
