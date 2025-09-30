import { forwardRef } from 'react';

const Select = forwardRef(({ 
  label,
  error,
  helper,
  required = false,
  options = [],
  placeholder = 'Seleccionar...',
  className = '',
  containerClassName = '',
  size = 'md',
  disabled = false,
  ...props 
}, ref) => {
  // Tamaños
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  };

  // Clases base
  const baseClasses = 'block w-full rounded-md border shadow-sm focus:outline-none focus:ring-1 transition-colors bg-white';
  
  // Clases condicionales
  const selectClasses = [
    baseClasses,
    sizes[size] || sizes.md,
    error 
      ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
      : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
    disabled ? 'bg-gray-50 cursor-not-allowed' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClassName}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      {/* Select */}
      <select
        ref={ref}
        className={selectClasses}
        disabled={disabled}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option 
            key={option.value} 
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
      
      {/* Helper text */}
      {helper && !error && (
        <p className="mt-1 text-sm text-gray-500">{helper}</p>
      )}
      
      {/* Error message */}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;