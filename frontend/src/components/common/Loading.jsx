function Loading({ 
  size = 'md', 
  color = 'blue', 
  text = '', 
  fullScreen = false,
  className = ''
}) {
  // Tamaños del spinner
  const sizes = {
    xs: 'h-4 w-4',
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  };

  // Colores del spinner
  const colors = {
    blue: 'border-blue-600',
    gray: 'border-gray-600',
    red: 'border-red-600',
    green: 'border-green-600',
    yellow: 'border-yellow-600',
    purple: 'border-purple-600',
  };

  const spinnerClasses = [
    'animate-spin rounded-full border-2 border-t-transparent',
    sizes[size] || sizes.md,
    colors[color] || colors.blue,
  ].join(' ');

  const content = (
    <div className={`flex flex-col items-center justify-center space-y-2 ${className}`}>
      <div className={spinnerClasses}></div>
      {text && (
        <p className="text-sm text-gray-600 animate-pulse">{text}</p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-75 z-50 flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
}

// Componente de loading para botones
Loading.Button = function ButtonLoading({ size = 'sm', color = 'white' }) {
  const sizes = {
    xs: 'h-3 w-3',
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
  };

  const colors = {
    white: 'border-white',
    blue: 'border-blue-600',
    gray: 'border-gray-600',
  };

  return (
    <div 
      className={`
        animate-spin rounded-full border-2 border-t-transparent
        ${sizes[size] || sizes.sm}
        ${colors[color] || colors.white}
      `}
    />
  );
};

// Componente de skeleton loading
Loading.Skeleton = function Skeleton({ 
  lines = 1, 
  height = 'h-4', 
  className = '' 
}) {
  return (
    <div className={`animate-pulse space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={`bg-gray-300 rounded ${height} ${
            index === lines - 1 ? 'w-3/4' : 'w-full'
          }`}
        />
      ))}
    </div>
  );
};

// Componente de loading para cards
Loading.Card = function CardLoading({ className = '' }) {
  return (
    <div className={`bg-white p-6 rounded-lg border border-gray-200 ${className}`}>
      <div className="animate-pulse">
        <div className="flex items-center space-x-4 mb-4">
          <div className="rounded-full bg-gray-300 h-12 w-12"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            <div className="h-3 bg-gray-300 rounded w-1/4"></div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3 bg-gray-300 rounded"></div>
          <div className="h-3 bg-gray-300 rounded w-5/6"></div>
          <div className="h-3 bg-gray-300 rounded w-4/6"></div>
        </div>
      </div>
    </div>
  );
};

export default Loading;