

export default function NewsItems(props) {
  return (
    <div className="card" style="width: 18rem;">
  <img src={props.pic} className="card-img-top" alt="image"/>
  <div className="card-body">
    <h5 className="card-title">{props.title}</h5>
    <div>
      <p>{props.source}</p>
    <p>{new Date(props.date).toDateString()}</p>
    </div>
    <p className="card-text">{props.description}</p>
    <a href={props.url} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
      Read More
    </a>
  </div>
</div>
  )
}
