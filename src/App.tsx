import './App.css'
import Header from './components/Header'
import Navigation from './components/Navigation'
import Cards from './components/Cards'
function App() {

  return (
    <>
      <Navigation />
      <Header />
      <Cards name="Nature" imageSrc="src/assets/nature.jpg"/>
      <Cards name="Technology" imageSrc="src/assets/technology.jpg"/>
      <Cards name="Space" imageSrc="src/assets/space.jpg"/>

    </>
  )
}

export default App
