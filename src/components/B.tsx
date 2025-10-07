import type { Cards } from "../App";

interface BProps {
  card : Cards;
}

const B = ({card}:BProps) => {
  return (
    <div className="w-64 h-96 flex flex-col bg-white shadow rounded-2xl p-2 justify-between">
        <div><img className="rounded-2xl" src={card.picture} alt="" /></div>
        <div>
            <h1 className="text-2xl font-bold">{card.title}</h1>
            <p className="text-sm">{card.para}</p>
        </div>
        <div className="text-purple-600 text-2xl font-bold">{card.link}</div>
    </div>
  )
}

export default B
