import React from 'react'
import Career from '../components/Career'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import JobApplicationForm from '../components/JobApplicationForm';

function CareerPage() {
  return (
    <div>

      <Navbar />
      <div className="min-h-screen pt-16 bg-base-200 sm:pt-20">
      <Career />
      <JobApplicationForm />
      
        </div>
      <Footer />
    </div>
  )
}

export default CareerPage;