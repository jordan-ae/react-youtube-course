import './sidebar.css'

const items = [
  {
    label: 'Home',
    active: true,
    icon: 'M4 10.5V21h6v-6h4v6h6V10.5L12 3 4 10.5z',
  },
  {
    label: 'Shorts',
    icon: 'M17.77 10.32l-1.2-.5 1.32-.62a3.76 3.76 0 0 0-3.2-6.79L6.9 5.87a3.76 3.76 0 0 0-1.53 5.34 3.76 3.76 0 0 0 .96 6.4l1.2.5-1.32.62a3.76 3.76 0 0 0 3.2 6.79l7.79-3.46a3.76 3.76 0 0 0 1.53-5.34 3.76 3.76 0 0 0-.96-6.4zM10 14.65v-5.3L15 12l-5 2.65z',
  },
  {
    label: 'Subscriptions',
    icon: 'M18 4H6v2h12V4zm2 4H4v2h16V8zm2 4H2v10h20V12z',
  },
  {
    label: 'You',
    icon: 'M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z',
  },
]

function Sidebar() {
  return (
    <nav className="sidebar">
      {items.map((item) => (
        <a
          key={item.label}
          href="#"
          className={`sidebar__item${item.active ? ' sidebar__item--active' : ''}`}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" className="sidebar__icon">
            <path fill="currentColor" d={item.icon} />
          </svg>
          <span className="sidebar__label">{item.label}</span>
        </a>
      ))}
    </nav>
  )
}

export default Sidebar
