import './card.css'

function Card() {
  return (
    <article className="video-card">
      <div className="video-card__thumb">
        <img src="https://picsum.photos/seed/react1/360/202" alt="Video thumbnail" loading="lazy" />
        <span className="video-card__duration">12:04</span>
      </div>
      <div className="video-card__body">
        <img className="video-card__avatar" src="https://i.pravatar.cc/48?img=11" alt="Channel" loading="lazy" />
        <div className="video-card__meta">
          <h3 className="video-card__title">Building a YouTube Clone with React from Scratch</h3>
          <p className="video-card__channel">Historically</p>
          <p className="video-card__stats">1M views &middot; 1 day ago</p>
        </div>
      </div>
    </article>
  )
}

export default Card
