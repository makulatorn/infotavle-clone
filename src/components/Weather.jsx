import { useQuery } from "@tanstack/react-query";
import AnimatedBackground from "./AnimatedBackground";

const thirtyMins = 1000 * 60 * 30;

async function fetchWeather() {
  const res = await fetch(
    "https://api.weatherapi.com/v1/forecast.json?key=67c4f28caf7044378e8113418251908&q=Roskilde,Denmark&days=14&lang=da",
  );
  if (!res.ok) throw new Error("Kunne ikke hente vejrudsigten");
  return res.json();
}

function WeeklyWeather() {
  const {
    data: forecast,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["weeklyWeather", "roskilde"],
    queryFn: fetchWeather,
    staleTime: thirtyMins, //data "fresh" for 30 mins
    refetchInterval: thirtyMins, //refetch after 30 mins
    retry: 1, //retries to fetch 1 (one) time before throwing error
  });

  if (isLoading) return <p>Indlæser vejrudsigten...</p>;
  if (error) return <p>Fejl: {error.message}</p>;

  const weather = forecast.forecast.forecastday;
  const today = weather[0];
  const t = today.day.condition.text.toLowerCase();

  let backgroundIcon = null;
  if (t.includes("regn")) backgroundIcon = "RAIN";
  else if (t.includes("klar")) backgroundIcon = "CLEAR_DAY";
  else if (t.includes("let") && t.includes("skyet"))
    backgroundIcon = "PARTLY_CLOUDY_DAY";
  else if (t.includes("skyet")) backgroundIcon = "CLOUDY";
  else if (t.includes("blæs")) backgroundIcon = "WIND";
  else if (t.includes("tåge")) backgroundIcon = "FOG";
  else if (t.includes("sne")) backgroundIcon = "SNOW";

  return (
    <>
      {/* Background shown ONCE, based on today's weather */}
      {backgroundIcon && <AnimatedBackground icon={backgroundIcon} />}

      <ul className="weather__list">
        {weather.map((day) => (
          <li className="weather__day" key={day.date}>
            <strong className="capitalize">
              {new Date(day.date).toLocaleDateString("da-DK", {
                weekday: "long",
              })}
            </strong>{" "}
            {day.day.avgtemp_c}°C {day.day.condition.text}
            <img
              src={day.day.condition.icon}
              alt={day.day.condition.text}
              style={{ marginLeft: "8px" }}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

export default WeeklyWeather;
