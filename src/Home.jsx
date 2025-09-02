import Time from "./components/Time";
import TodayDate from "./components/TodayDate";
import WeeklyWeather from "./components/Weather";
import Logo from "./components/Logo";
import "./App.css";
import InfoCarousel from "./components/InfoCarousel";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { compress, decompress } from "lz-string";

const threeHrs = 1000 * 60 * 60 * 3;

const localStoragePersister = createAsyncStoragePersister({
  storage: window.localStorage, //saves fetch to local storage
  serialize: (data) => compress(JSON.stringify(data)), //compresses/decompresses to save space
  deserialize: (data) => JSON.parse(decompress(data)),
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: threeHrs, //data "fresh" for 3 hours
    },
  },
});

persistQueryClient({
  //whenever react query updates cache, saves cache to localStorage
  queryClient,
  persister: localStoragePersister, //refresh/reload react-query tries to read from localStorage, compress/decompress and restore date
  maxAge: threeHrs, //expire localStorage after 3 hours
});
function Home() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <section className="date-time">
          <Time />
          <TodayDate />
        </section>
        <section className="weather ">
          <WeeklyWeather />
        </section>
        <section className="info__container">
          <InfoCarousel />
        </section>
        <figure className="logo">
          <Logo />
        </figure>
      </QueryClientProvider>
    </>
  );
}

export default Home;
