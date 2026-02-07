function NewsItem({ title, description, src, url }) {
  return (
    <>
      <div className="card h-100 w-100 shadow-sm">
        <img
          src={src}
          className="card-img-top"
          alt={title}
          style={{ height: "180px", objectFit: "cover" }}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}</h5>

          <p className="card-text flex-grow-1">
            {description || "No description available."}
          </p>

          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary mt-auto"
          >
            Read More
          </a>
        </div>
      </div>
    </>
  );
}
export default NewsItem;
