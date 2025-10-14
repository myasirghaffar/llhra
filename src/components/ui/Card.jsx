const Card = ({ 
  children, 
  className = '', 
  hover = true,
  ...props 
}) => {
  return (
    <div 
      className={`bg-white rounded-xl shadow-md ${
        hover ? 'hover:shadow-lg transition-shadow duration-300' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card

