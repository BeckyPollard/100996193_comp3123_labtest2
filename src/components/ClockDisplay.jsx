import { useState, useEffect } from "react";
import { interval, map } from "rxjs"; // https://rxjs.dev/api

const ClockDisplay = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const clockSubscription = interval(1000)
      .pipe(map(() => new Date().toLocaleTimeString()))
      .subscribe((timeString) => {
        setCurrentTime(timeString);
      });

    return () => clockSubscription.unsubscribe();
  }, []);

  return <p id='clock'>Local Time: {currentTime}</p>;
};

export default ClockDisplay;
