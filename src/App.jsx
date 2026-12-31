import { Analytics } from "@vercel/analytics/react"
import './App.css';
import Donate from './Donate';
import Footer from './Footer';
import Header from './Header';


function App() {
  return (
    <>
      <Analytics />
      <Header />
      <Donate />
      <Footer />
    </>
  )
}

export default App;
