export default function EventFeed({ events }) {
  const getEventStyle = (type) => {
    switch (type) {
      case 'competitor_move':
        return 'event-card event-competitor';
      case 'customer_sentiment':
        return 'event-card event-customer';
      case 'market_shift':
        return 'event-card event-market';
      default:
        return 'event-card';
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const reversedEvents = [...events].reverse();

  return (
    <div className="event-feed">
      <h3 className="event-feed-title">Live Event Feed</h3>
      <div className="event-list">
        {reversedEvents.length === 0 ? (
          <div className="event-card event-empty">
            Waiting for events...
          </div>
        ) : (
          reversedEvents.map((event, index) => (
            <div 
              key={`${event.date}-${index}`} 
              className={getEventStyle(event.type)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="event-date">{formatDate(event.date)}</span>
              <p className="event-message">{event.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
