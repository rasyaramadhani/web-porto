import { useEffect, useState } from "react";

const jakartaTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
});

export default function ContactClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return <time dateTime={now.toISOString()}>{jakartaTime.format(now)} WIB</time>;
}
