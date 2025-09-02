const threeHrs = 1000 * 60 * 60 * 3;

const fetchSchedule = async () => {
  const res = await fetch("http://10.64.2.55:3000/schedule", {
    headers: {
      Authorization: import.meta.env.VITE_AUTH_HEADER,
    },
  });
  if (!res.ok) throw new Error("Kunne ikke hente skemaet :(");
  return res.json();
};
export default function Webudvikler() {
  const {
    data: slides,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["schedule"],
    queryFn: fetchSchedule,
    staleTime: threeHrs,
    refetchInterval: threeHrs,
    retry: 1,
  });

  const getClassName = useMemo(() => getClassNameFactory(klasserNavn), []);
  if (isLoading) return <p>Indlæser skema..</p>;
  if (error) return <p>Fejl: {error.message}</p>;
}
