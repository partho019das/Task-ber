
import './App.css'
import Footer from './Footer'
import Header from './Header'
import Hero from './Hero'
import Taskbord from './task/Taskbord'

function App() {


  return (
    <>
      <Header></Header>
      <div className='flex flex-col justify-center items-center'>
        <Hero></Hero>
        <Taskbord></Taskbord>
      </div>
      <Footer></Footer>
    </>
  )
}

export default App
