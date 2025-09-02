
import { GetKlasser } from "../../../assets/api";
import { teachersNavn, klasserNavn, getClassNameFactory } from "../slides__components/NavnCodes";
import { useState, useEffect, useMemo } from "react";

export default function WebU() {

     const [slides, setSlides] = useState([]);

  useEffect(() => {
    GetKlasser()
      .then((data) => setSlides(data))
      .catch((err) => console.error(err));
  }, []);

     const getClassName = useMemo(() => getClassNameFactory(klasserNavn), []);

  return (
    <>
      <h1 className="slide__title text-5xl text-center mb-8">Webudvikler</h1>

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
            ?.filter((k) => k.class.includes("1465"))
            .map((klasse, i) => (
              <tr key={i}>
                {console.log(klasse.class)}
                <td>
                  {klasse.class.startsWith("0") ? (
                    <>
                      {getClassName(klasse.class)} <span>- Grundforløb 2 </span>
                    </>
                  ) : klasse.class.startsWith("1") ? (
                    <>
                      {getClassName(klasse.class)} <span>- Hovedforløb</span>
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


  // const getClassName = useMemo(() => getClassNameFactory(klasserNavn), []);
  // if (isLoading) return <p>Indlæser skema..</p>;
  // if (error) return <p>Fejl: {error.message}</p>;
  // return (
  //   <>
  //     <h1 className="slide__title text-5xl text-center mb-8">Webudvikler</h1>

  //     <table className="pt-15 w-full text-left klasse__table">
  //       <thead>
  //         <tr>
  //           <th>Klasse</th>
  //           <th>Underviser</th>
  //           <th>Lokale</th>
  //         </tr>
  //       </thead>
  //       <tbody>
  //         {slides
  //           ?.filter((k) => k.class.includes("1465"))
  //           .map((klasse, i) => (
  //             <tr key={i}>
  //               {console.log(klasse.class)}
  //               <td>
  //                 {klasse.class.startsWith("0") ? (
  //                   <>
  //                     {getClassName(klasse.class)} <span>- Grundforløb 2 </span>
  //                   </>
  //                 ) : klasse.class.startsWith("1") ? (
  //                   <>
  //                     {getClassName(klasse.class)} <span>- Hovedforløb</span>
  //                   </>
  //                 ) : (
  //                   getClassName(klasse.class)
  //                 )}
  //               </td>

  //               <td>
  //                 {klasse.teacher
  //                   .split(", ")
  //                   .map((code) => code.trim())
  //                   .map((code) => teachersNavn[code] || code)
  //                   .join(", ")}
  //               </td>
  //               <td>{klasse.classroom || "-"}</td>
  //             </tr>
  //           ))}
  //       </tbody>
  //     </table>
  //   </>
  // );