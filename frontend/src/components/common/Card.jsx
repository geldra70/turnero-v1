function Card({ 
  children, 
  title, 
  subtitle, 
  className = '',
  padding = 'md',
  shadow = 'md',
  hover = false,
  clickable = false,
  onClick,
  ...props 
}) {
  // Tamaños de padding
  const paddings = {
    none: '',
    xs: 'p-2',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  // Tamaños de sombra
  const shadows = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
  };

  // Clases base
  const baseClasses = 'bg-white rounded-lg border border-gray-200';
  
  // Clases dinámicas
  const dynamicClasses = [
    baseClasses,
    paddings[padding] || paddings.md,
    shadows[shadow] || shadows.md,
    hover ? 'transition-shadow duration-200 hover:shadow-lg' : '',
    clickable ? 'cursor-pointer transition-transform duration-200 hover:scale-[1.02]' : '',
    className
  ].filter(Boolean).join(' ');

  const CardComponent = clickable ? 'div' : 'div';

  return (
    <CardComponent
      className={dynamicClasses}
      onClick={clickable ? onClick : undefined}
      {...props}
    >
      {/* Header del Card */}
      {(title || subtitle) && (
        <div className={`${children ? 'mb-4' : ''}`}>
          {title && (
            <h3 className="text-lg font-semibold text-gray-900">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-gray-600 mt-1">
              {subtitle}
            </p>
          )}
        </div>
      )}
      
      {/* Contenido del Card */}
      {children}
    </CardComponent>
  );
}

// Componentes adicionales para casos específicos
Card.Header = function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

Card.Body = function CardBody({ children, className = '', padding = 'md' }) {
  const paddings = {
    none: '',
    xs: 'p-2',
    sm: 'p-4', 
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div className={`${paddings[padding] || paddings.md} ${className}`}>
      {children}
    </div>
  );
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg ${className}`}>
      {children}
    </div>
  );
};

export default Card;