
import { GetKlasser } from "../../../assets/api";
import { teachersNavn, klasserNavn, getClassNameFactory } from "../slides__components/NavnCodes";
import { useState, useEffect, useMemo } from "react";

export default function GrundF() {

     const [slides, setSlides] = useState([]);

  useEffect(() => {
    GetKlasser()
      .then((data) => setSlides(data))
      .catch((err) => console.error(err));
  }, []);

   const getClassName = useMemo(() => getClassNameFactory(klasserNavn), []);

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
                !k.class.includes("pte"), // 
            )
            .map((klasse, i) => (
              <tr key={i}>
                 <td>
                  {["1a", "1b", "1c", "1d", "1e"].some((eux) =>
                    klasse.class.endsWith(eux),
                  ) ? (
                    <>
                      {klasse.class} <span> - EUX</span>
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
    )
}

{/* <table className="pt-15 w-full text-left klasse__table">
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
                !k.class.includes("pte"), // 
            )
            .map((klasse, i) => (
              <tr key={i}>
                <td>
                  {["1a", "1b", "1c", "1d", "1e"].some((eux) =>
                    klasserNavn(klasse.class).endsWith(eux),
                  ) ? (
                    <>
                     <span>- EUX</span>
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
</table> */}