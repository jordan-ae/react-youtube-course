import './interest.css'

const chips = [
  'All', 'Music', 'AI', 'Fun', 'Sports', 'Travel', 'Gaming', 'Live', 'Movies',
  'Podcasts', 'News', 'Comedy', 'Coding',
]

function Interest() {
  return (
    <div className="interest">
      {chips.map((chip, i) => (
        <button
          key={chip}
          className={`interest__chip${i === 0 ? ' interest__chip--active' : ''}`}
        >
          {chip}
        </button>
      ))}
    </div>
  )
}

export default Interest
