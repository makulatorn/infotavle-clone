import { GetKlasser } from "../../../assets/api";
import { teachersNavn } from "../slides__components/NavnCodes";
import { useQuery } from "@tanstack/react-query";

const threeHrs = 1000 * 60 * 60 * 3;

export default function TekniskD() {
  const {
    data: slides,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["schedule"],
    queryFn: GetKlasser,
    staleTime: threeHrs,
    refetchInterval: threeHrs,
    retry: 1,
  });

  if (isLoading) return <p>Indlæser skema..</p>;
  if (error) return <p>Fejl: {error.message}</p>;

  return (
    <>
      <h1 className="slide__title text-5xl text-center mb-8">Teknisk Design</h1>

      <table className="pt-15 w-full text-left klasse__table">
        <thead>
          <tr>
            <th>Klasse</th>
            <th>Underviser</th>
            <th>Lokale</th>
          </tr>
        </thead>
        <tbody>
          {slides
            ?.filter(
              ({ class: className }) =>
                className.includes("1890") && !className.includes("on"),
            )
            .map(({ class: className, teacher, classroom }, i) => (
              <tr key={i}>
                <td>
                  {className.startsWith("0") ? (
                    <span className="level">
                      Grundforløb 2{" "}
                      {className.endsWith("b")
                        ? "- Bygge og anlæg"
                        : className.endsWith("m")
                          ? "- Industriel produktion"
                          : null}
                    </span>
                  ) : className.startsWith("1") ? (
                    <span className="level">
                      Hovedforløb 1{" "}
                      {className.endsWith("b")
                        ? "- Bygge og anlæg"
                        : className.endsWith("m")
                          ? "- Industriel produktion"
                          : null}
                    </span>
                  ) : className.startsWith("2") ? (
                    <span className="level">
                      Hovedforløb 2{" "}
                      {className.endsWith("b")
                        ? "- Bygge og anlæg"
                        : className.endsWith("m")
                          ? "- Industriel produktion"
                          : null}
                    </span>
                  ) : className.startsWith("3") ? (
                    <span className="level">
                      Hovedforløb 3{" "}
                      {className.endsWith("b")
                        ? "- Bygge og anlæg"
                        : className.endsWith("m")
                          ? "- Industriel produktion"
                          : null}
                    </span>
                  ) : className.startsWith("4") ? (
                    <span className="level">
                      Hovedforløb 4{" "}
                      {className.endsWith("b")
                        ? "- Bygge og anlæg"
                        : className.endsWith("m")
                          ? "- Industriel produktion"
                          : null}
                    </span>
                  ) : (
                    "Ukendt data"
                  )}
                </td>
                <td>
                  {teacher
                    .split(", ")
                    .map((code) => code.trim())
                    .map((code) => teachersNavn[code] || code)
                    .join(", ")}
                </td>
                <td>{classroom || "-"}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </>
  );
}

