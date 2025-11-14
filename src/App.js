// import logo from './logo.svg';
import './App.css';
import About from './componets/about/About';
import Contact from './componets/contact/Contact';
import Footer from './componets/footer/Footer';
import Intro from './componets/intro/Intro';
import Navbar from './componets/navbar/Navbar';
import Work from './componets/portfolio/Work';


function App() {
  return (
    <div className="App">
         <Navbar/>
         <Intro/>
         <About/>
         <Work/>
         <Contact/>
         <Footer/>
    </div>
  );
}

export default App;
