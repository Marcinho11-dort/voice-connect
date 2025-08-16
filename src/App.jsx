import { useState, useEffect } from 'react'
import reactLogo from './assets/logo.png'
import './App.css'
import Header from './Header'
import MainBlock from './MainBlock'
import Services from './Services'
import WhyUs from './WhyUs'
import Achievements from './Achievements'
import ClientReviews from './ClientReviews'
import ContactForm from './ContactForm'
import Faq from './Faq'

function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("nightMode");
    return saved === "true";
  });

  useEffect(() => {
    localStorage.setItem("nightMode", dark ? "true" : "false");
  }, [dark]);

  return (
    <div className={`App${dark ? " dark" : ""}`}>
      <Header dark={dark} setDark={setDark} />
      <MainBlock />
      <Services />
      <WhyUs />
      <Achievements />
      <ClientReviews />
      <Faq />
      <ContactForm />
    </div>
  )
}

export default App
