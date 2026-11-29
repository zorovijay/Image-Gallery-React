export default function ImageCard({ image }) {
    const { imageUrl, title, description, location } = image;

    return (
        <article className="image-card">
            <div className="image-card__media">
                <img className="image-card__image" src={imageUrl} alt={title} loading="lazy" />
                <span className="image-card__location">{location}</span>
            </div>
            <div className="image-card__content">
                <h2 className="image-card__title">{title}</h2>
                <p className="image-card__description">{description}</p>
            </div>
        </article>
    );
}