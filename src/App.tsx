import './App.css'
// Importing components
import Header from './components/header/header';
import HomePage from './pages/Home/HomePage';

// Importing SVG icons
import call from '../src/assets/call.svg'
import tg from '../src/assets/tg.svg'
import home from '../src/assets/home.svg'
import help from '../src/assets/help.svg'
import task from '../src/assets/task.svg'


function App() {

  return (
    <div className="grid mx-auto my-auto">
      <Header imgSrc={home} imgSrc2={task} imgSrc3={tg} imgSrc4={help} imgSrc5={call}/>
      <HomePage />
    </div>
  )
}

export default App
