
import './App.css'
import A from './components/A'
import B from './components/B'
import C from './components/C'
import ExampleComponent from './components/ExampleComponent'

export type Cards = {
  picture: string;
  title: string;
  para: string;
  link: string;
}

function App() {
  const card1: Cards = {
    picture: "https://images.unsplash.com/photo-1755502046743-78265e184cc3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDF8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D",
    title: "Team Celebration on the 25th",
    para: "Reserve your slot and celebrate our milestone with us",
    link: "RSVP now",
  }
  const card2: Cards = {
    picture: "https://images.unsplash.com/photo-1755502046743-78265e184cc3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDF8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D",
    title: "Team Celebration on the 25th",
    para: "Reserve your slot and celebrate our milestone with us",
    link: "RSVP now",
  }
  const card3: Cards = {
    picture: "https://images.unsplash.com/photo-1755502046743-78265e184cc3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDF8Q0R3dXdYSkFiRXd8fGVufDB8fHx8fA%3D%3D",
    title: "Team Celebration on the 25th",
    para: "Reserve your slot and celebrate our milestone with us",
    link: "RSVP now",
  }
  return (
    <>
    <C/>
    <div className='w-210 mx-auto bg-gray-300 p-4 '>
      <h1 className='text-4xl font-bold mb-4'>Other Updates</h1>
      <div className='flex justify-around'>
        <div><B card={card1} /></div>
        <div><B card={card2} /></div>
        <div><B card={card3} /></div>
      </div>
    </div>
      <A/>
      {/* <ExampleComponent/> */}
    </>
  )
}

export default App
