import { useState } from "react"
import styles from "./places.module.css"
import { placesData } from "../../data/data"
import PlaceCard from "../PlaceCard"
import Button from "../Button"
import { getImageURL } from "../../utils/function"

function Places({ setCurrentPage }) {

  const [selectedPlace, setSelectedPlace] = useState(null)

  return (
    <div className={styles.container}>

      <h1 className={styles.title}>Explore Places</h1>

      {placesData.map((city, index) => (
        <div key={index} className={styles.section}>

          <h2 className={styles.cityTitle}>{city.city}</h2>

          <div className={styles.grid}>
            {city.images.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onClick={() => setSelectedPlace({ ...place, city: city.city })}
              />
            ))}
          </div>

        </div>
      ))}

      {/*  MODAL */}
      {selectedPlace && (
        <div className={styles.modal}>

          <div className={styles.modalContent}>

            <img
              src={getImageURL(selectedPlace.image)}
              alt=""
            />

            <h2>{selectedPlace.city}</h2>
            <h3>{selectedPlace.text}</h3>

            <p>{selectedPlace.detail}</p>

            <button className={styles.button} onClick={() => setSelectedPlace(null)}>
              Close
            </button>

          </div>

        </div>
      )}

      <Button text="Back Home" onClick={() => setCurrentPage(null)} />

    </div>
  )
}

export default Places