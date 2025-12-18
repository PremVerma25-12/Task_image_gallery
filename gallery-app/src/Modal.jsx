export default function Modal({ images, index, setIndex }) {
  const next = e => {
    e.stopPropagation()
    setIndex((index + 1) % images.length)
  }

  const prev = e => {
    e.stopPropagation()
    setIndex((index - 1 + images.length) % images.length)
  }

  return (
    <div className="modal" onClick={() => setIndex(null)}>
      <button className="nav left" onClick={prev}>‹</button>
      <img src={images[index].url} />
      <button className="nav right" onClick={next}>›</button>
    </div>
  )
}
