import React from 'react'

const variants = {
    primary: "bg-blue-400 text-white rounded-md hover:bg-blue-500", 
    secondary: "bg-gray-200 text-black rounded-md hover:bg-gray-300", 
    neutral: "text-black rounded-md hover:bg-gray-200"
}

const Alink = ({children, variant = "", href = ""}) => {
  return (
    <a href={href} className={`px-4 py-1 transition ${variants[variant]}`}>{children}</a>
  )
}

export default Alink