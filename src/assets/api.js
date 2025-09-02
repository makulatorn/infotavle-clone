export const GetKlasser = async () => {
  const res = await fetch("http://10.64.2.55:3000/schedule", {
    headers: {
      Authorization: import.meta.env.VITE_AUTH_HEADER,
    },
  });
  if (!res.ok) throw new Error("Kunne ikke hente skemaet :(");
  return res.json();
};
