import React from 'react'

const Footer = () => {
  return (
    <div className="mt-8 max-w-[560px] mx-auto px-2 text-center text-[12px] leading-6 text-[#5f6368]">
      <p className="font-medium align-text-top" >Never submit passwords through Google Forms.</p>
      <p className="mt-2">
        This form was created inside of navadhiti.com. -{' '}
        <a href="#" className="text-[#1a73e8] hover:underline">
          Contact form owner
        </a>
      </p>
      <p className="mt-2">
        Does this form look suspicious?{' '}
        <a href="#" className="text-[#1a73e8] hover:underline">
          Report
        </a>
      </p>
      <p className="mt-5 text-[24px] font-normal text-[#7e7f80]"><b>Google </b>Forms</p>
    </div>
  )
}

export default Footer
