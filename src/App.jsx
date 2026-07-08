import './App.css'
import Card from './card.jsx'
import CardGrid from './cardSection.jsx'
import Header from './header.jsx'
import Interest from './interest.jsx'
import Sidebar from './sidebar.jsx'

function App() {
  return (
    <> 
        <Header />
        <div className="main-content">
         <Sidebar />
         <div className="content">
        <Interest />
        <CardGrid />
         </div>
        </div>
    </>
  )
}

export default App


// Header: home, about link, contact link, login link, signup link