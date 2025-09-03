import { GetKlasser } from "../../../assets/api";
import {
  teachersNavn,
  klasserNavn,
  getClassNameFactory,
} from "../slides__components/NavnCodes";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

const threeHrs = 1000 * 60 * 60 * 3;

export default function GrundF() {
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

  const getClassName = useMemo(() => getClassNameFactory(klasserNavn), []);

  if (isLoading) return <p>Indlæser skema..</p>;
  if (error) return <p>Fejl: {error.message}</p>;

  return (
    <>
      <h1 className="slide__title text-5xl text-center mb-8">Grundforløb 1</h1>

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
              (k) =>
                k.class.includes("00329") &&
                !["J", "D", "C", "Q"].some((letter) =>
                  k.classroom?.includes(letter),
                ) &&
                !k.class.includes("pte"),
            )
            .map((klasse, i) => (
              <tr key={i}>
                <td>
                  {["1a", "1b", "1c", "1d", "1e"].some((eux) =>
                    klasse.class.endsWith(eux),
                  ) ? (
                    <>
                      Hold {klasse.class.slice(-2)} <span> - EUX</span>
                    </>
                  ) : (
                    getClassName(klasse.class)
                  )}
                </td>
                <td>
                  {klasse.teacher
                    .split(", ")
                    .map((code) => code.trim())
                    .map((code) => teachersNavn[code] || code)
                    .join(", ")}
                </td>
                <td>{klasse.classroom || "-"}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </>
  );
}
