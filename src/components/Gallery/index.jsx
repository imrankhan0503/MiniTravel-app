import { useState } from "react";
import styles from "./gallery.module.css";
import { galleryData } from "../../data/data";
import GalleryItem from "../GalleryItem";
import Button from "../Button";
import { getImageURL } from "../../utils/function";

function Gallery({ setCurrentPage }) {

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className={styles.container}>

      <h1 className={styles.title}>Gallery</h1>

      <div className={styles.grid}>
        {galleryData.map((item) => (
          <GalleryItem
            key={item.id}
            place={item}
            onClick={() => setSelectedImage(item)}
          />
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <img src={getImageURL(selectedImage.image)} alt="" />
            <h2>{selectedImage.name}</h2>
            <button className={styles.button} onClick={() => setSelectedImage(null)}>Close</button>
          </div>
        </div>
      )}

      <Button text="Back Home" onClick={() => setCurrentPage(null)} />

    </div>
  );
}

export default Gallery;