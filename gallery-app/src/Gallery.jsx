import { useState } from "react"
import UploadBox from "./UploadBox"
import Modal from "./Modal"

export default function Gallery() {
  const [images, setImages] = useState([])
  const [index, setIndex] = useState(null)

  const reorder = (from, to) => {
    const updated = [...images]
    const [moved] = updated.splice(from, 1)
    updated.splice(to, 0, moved)
    setImages(updated)
  }

  return (
    <div className="page">
      <h1>Image Gallery</h1>
      <UploadBox onAdd={setImages} />

      <div className="grid">
        {images.map((img, i) => (
          <div
            key={img.id}
            draggable
            onDragStart={e => e.dataTransfer.setData("i", i)}
            onDragOver={e => e.preventDefault()}
            onDrop={e => reorder(+e.dataTransfer.getData("i"), i)}
            className="card"
            onClick={() => setIndex(i)}
          >
            <img src={img.url} loading="lazy" />
          </div>
        ))}
      </div>

      {index !== null && (
        <Modal images={images} index={index} setIndex={setIndex} />
      )}
    </div>
  )
}
