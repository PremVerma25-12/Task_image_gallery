import { useState } from "react"

const limit = 5 * 1024 * 1024

export default function UploadBox({ onAdd }) {
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState("")

  const compress = file =>
    new Promise(res => {
      const img = new Image()
      img.src = URL.createObjectURL(file)
      img.onload = () => {
        const canvas = document.createElement("canvas")
        const scale = Math.min(1, 1200 / img.width)
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height)
        canvas.toBlob(b => res(b), "image/jpeg", 0.7)
      }
    })

  const handle = async files => {
    setError("")
    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        setError("Only image files allowed")
        return
      }
      if (file.size > limit) {
        setError("File too large")
        return
      }

      setProgress(15)
      const blob = await compress(file)
      setProgress(75)

      const url = URL.createObjectURL(blob)
      onAdd(prev => [...prev, { id: crypto.randomUUID(), url }])

      setProgress(100)
      setTimeout(() => setProgress(0), 400)
    }
  }

  return (
    <div
      className="upload"
      onDrop={e => {
        e.preventDefault()
        handle(e.dataTransfer.files)
      }}
      onDragOver={e => e.preventDefault()}
    >
      <input type="file" multiple accept="image/*" onChange={e => handle(e.target.files)} />
      <p>Click or Drag Images</p>
      {progress > 0 && <div className="bar" style={{ width: `${progress}%` }} />}
      {error && <span className="error">{error}</span>}
    </div>
  )
}
