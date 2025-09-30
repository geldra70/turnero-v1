// ========================================
// COMPONENTE BUTTON - SISTEMA DE DISEÑO
// ========================================
// Componente reutilizable de botón con múltiples variantes y estados
// Soporta diferentes tamaños, colores, estados de carga y accesibilidad

import { forwardRef } from 'react';

const Button = forwardRef(({ 
  children,           // Contenido del botón
  variant = 'primary', // Variante de color: primary, secondary, outline, danger, success, warning
  size = 'md',        // Tamaño: xs, sm, md, lg, xl
  disabled = false,   // Estado deshabilitado
  loading = false,    // Estado de carga con spinner
  fullWidth = false,  // Ocupa todo el ancho disponible
  className = '',     // Classes CSS adicionales
  type = 'button',    // Tipo HTML del botón
  onClick,           // Función de click
  ...props          // Props adicionales para el elemento button
}, ref) => {
  
  // ========================================
  // DEFINICIÓN DE VARIANTES DE COLOR
  // ========================================
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white border-transparent focus:ring-blue-500',
    secondary: 'bg-gray-600 hover:bg-gray-700 text-white border-transparent focus:ring-gray-500',
    outline: 'bg-transparent hover:bg-gray-50 text-gray-700 border-gray-300 focus:ring-gray-500',
    danger: 'bg-red-600 hover:bg-red-700 text-white border-transparent focus:ring-red-500',
    success: 'bg-green-600 hover:bg-green-700 text-white border-transparent focus:ring-green-500',
    warning: 'bg-yellow-600 hover:bg-yellow-700 text-white border-transparent focus:ring-yellow-500',
  };

  // ========================================
  // DEFINICIÓN DE TAMAÑOS
  // ========================================
  const sizes = {
    xs: 'px-2.5 py-1.5 text-xs',
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
    xl: 'px-6 py-3 text-base',
  };

  // Clases base
  const baseClasses = 'inline-flex items-center justify-center border font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  // Combinar clases
  const buttonClasses = [
    baseClasses,
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth ? 'w-full' : '',
    disabled || loading ? 'cursor-not-allowed opacity-50' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      ref={ref}
      type={type}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={loading ? undefined : onClick}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;