import styles from "./place-card.module.css"
import { getImageURL } from "../../utils/function"

function PlaceCard({ place, onClick }) {

  return (
    <div className={styles.card} onClick={onClick}>
      <img src={getImageURL(place.image)} alt="" />
      <p>{place.text}</p>
    </div>
  )
}

export default PlaceCard