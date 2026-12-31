import './App.css';
import Donate from './Donate';
import Footer from './Footer';
import Header from './Header';
import { Analytics } from '@vercel/analytics/react';


function App() {
  return (
    <>
      <Header />
      <Donate />
      <Footer />
      <Analytics />
    </>
  )
}

export default App;
