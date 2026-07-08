import Card from "./card"

function CardGrid(){
1
    const cards = [{id: 1, title: "Card 1"}, {id: 2, title: "Card 2"}, {id: 3, title: "Card 3"}]

    return (
        <div className="card-grid">
            {cards.map((card) => (
              <Card />
            ))}v 
        </div>
    )
}

export default CardGrid