// src/components/ActivityItem.jsx
import React from 'react';

// Small subcomponents for post/comment display
function PostSnippet({ a }) {
  return (
    <div style={{ padding: 12, borderRadius: 8, border: '1px solid #e6e7eb', background: '#fff' }}>
      <div style={{ fontWeight: 800 }}>{a.user} posted: {a.title}</div>
      <div style={{ marginTop: 6, color: '#374151' }}>{a.body}</div>
      <div style={{ marginTop: 8, fontSize: 12, color: '#6b7280' }}>{new Date(a.timestamp).toLocaleString()}</div>
    </div>
  );
}

function CommentSnippet({ a }) {
  return (
    <div style={{ padding: 12, borderRadius: 8, border: '1px solid #e6e7eb', background: '#fff' }}>
      <div style={{ fontWeight: 700 }}>{a.user} commented on <strong>{a.postTitle}</strong></div>
      <div style={{ marginTop: 6, color: '#374151' }}>{a.comment}</div>
      <div style={{ marginTop: 8, fontSize: 12, color: '#6b7280' }}>{new Date(a.timestamp).toLocaleString()}</div>
    </div>
  );
}

export default function ActivityItem({ activity }) {
  // Gate: defensive check
  if (!activity) return null;

  // Use if/else chain (switch analogue) to render based on type
  if (activity.type === 'post') {
    return <PostSnippet a={activity} />;
  } else if (activity.type === 'comment') {
    return <CommentSnippet a={activity} />;
  } else if (activity.type === 'like') {
    return (
      <div style={{ padding: 12, borderRadius: 8, border: '1px solid #e6e7eb', background: '#fff' }}>
        <div style={{ fontWeight: 700 }}>{activity.user} liked <strong>{activity.postTitle}</strong></div>
        <div style={{ marginTop: 8, fontSize: 12, color: '#6b7280' }}>{new Date(activity.timestamp).toLocaleString()}</div>
      </div>
    );
  } else if (activity.type === 'follow') {
    return (
      <div style={{ padding: 12, borderRadius: 8, border: '1px solid #e6e7eb', background: '#fff' }}>
        <div style={{ fontWeight: 700 }}>{activity.user} started following {activity.target}</div>
        <div style={{ marginTop: 8, fontSize: 12, color: '#6b7280' }}>{new Date(activity.timestamp).toLocaleString()}</div>
      </div>
    );
  } else {
    // final else: fallback for unknown type
    return (
      <div style={{ padding: 12, borderRadius: 8, border: '1px dashed #f97316', background: '#fff7ed' }}>
        Unknown activity type.
        <div style={{ marginTop: 6, fontSize: 12, color: '#7c2d12' }}>Raw data: {JSON.stringify(activity)}</div>
      </div>
    );
  }
}
