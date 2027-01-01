import React from "react"

const HeroImage = ({ image }) => {
  if (!image || !image.images || !image.images.fallback) {
    return null
  }

  const { fallback, sources = [] } = image.images

  return (
    <picture className="hero-bg-image">
      {sources.map((source, index) => (
        <source
          key={index}
          type={source.type}
          srcSet={source.srcSet}
          sizes={source.sizes}
        />
      ))}
      <img
        src={fallback.src}
        srcSet={fallback.srcSet}
        sizes={fallback.sizes}
        alt=""
        loading="eager"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </picture>
  )
}

export default HeroImage
