import styles from "./gallery-item.module.css";
import { getImageURL } from "../../utils/function";

function GalleryItem({ place, onClick }) {
  return (
       <div className={styles.item} onClick={onClick}>
      <img src={getImageURL(place.image)} alt="" />
    </div>
  );
}

export default GalleryItem;