export default function Pauser() {

    return (
        <>
        <h1 className="slide__title text-5xl text-center mb-8">Pauser</h1>
        <section className="slide__pauser">

        <ul className="slide__descript mt-4">
            <span>
                <li className="pause__time">Formiddagspause: Kl. 9:40</li>
                <li className="pause__time">Frokostpausen: Kl. 11:30</li>
                <li className="pause__time">Eftermiddagspause: Kl. 13:30</li>
            </span>
        </ul>
         <img
                  className="mappy"
                  src="./map.svg"
                  alt="map of canteen and more"
                />
        </section>
        </>
    )
}
