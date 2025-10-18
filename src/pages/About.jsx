import React from 'react'
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import WhyChoose from './Whychoose';
import { PlatformWork } from './PlatformWork';
export default function About() {
  return (
    <>
      <Navbar />
      <div>About</div>
                  {/* chosse */}
            <WhyChoose />
            {/* PlatformWork */}
            <PlatformWork />
      <Footer />
    </>
  )
}
