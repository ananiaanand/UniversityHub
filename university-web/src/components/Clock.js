import React, { useState, useEffect } from 'react';

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const formattedTime = now.toLocaleTimeString();

  return (
    <section className="datetime-display" style={{ margin: '20px 0' }}>
      <p>Today is {formattedDate}</p>
      <p>Current time: {formattedTime}</p>
    </section>
  );
}

export default Clock;
