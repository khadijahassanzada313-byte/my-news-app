import image from '../assets/News.jpg';
const NewsItem= ({title, description, src, url}) => {
    return(
     <div 
  className="card bg-dark text-light mb-3 d-inline-flex my-3 mx-3 px-2 py-2" 
  style={{ maxWidth: "400px" }}
>

        <img 
  src={src ? src : image} 
  style={{ height: "200px", width: "100%", objectFit: "cover" }} 
  className="card-img-top" 
  alt="news" 
/>

  
  <div className="card-body">
    <h5 className="card-title">{title.slice(0, 50)}</h5>
    <p className="card-text">{description? description.slice(0, 90):" news is current event. it is information about somthing that has just happened."}</p>
    <a href={url} className="btn btn-primary">Read more</a>
  </div>
</div>
  
    )
}
export default NewsItem;