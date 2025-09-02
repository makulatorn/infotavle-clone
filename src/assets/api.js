
export async function GetKlasser() {
  const response = await fetch("/data/sampledata.json");
  if (!response.ok) {
    throw new Error("Kunne ikke hente data");
  }
  return response.json();
}


