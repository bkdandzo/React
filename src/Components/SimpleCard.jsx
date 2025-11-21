import React from 'react'
import Image from './Image'
import Title from './Title'
import Description from './Description'

const SimpleCard = () => {
  return (
    <div className="flex mt-50 w-350 shadow-2xl bg-blue-600 ml-80 rounded-lg">
      <div>
        <Image />
      </div>

      <div className="w-full">
        <Title text="DAN KAY's PRO ARENA" />
        <Description text="Providing top-notch I.T software services and troubleshooting for businesses and individuals. Specializing in products sales from US, delivering reliable products and expert support for all your tech needs and other services applicable." />
      </div>
    </div>
  );
}

export default SimpleCard