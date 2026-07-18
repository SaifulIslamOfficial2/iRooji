import React from 'react';

/**
 * FormField — a labelled input, textarea, or select.
 * Eliminates the repeated label + input pattern across Login, Register, Dashboards.
 *
 * Props:
 *   label     — string
 *   type      — 'text' | 'email' | 'tel' | 'password' | 'url' | 'select' | 'textarea'
 *   value     — controlled value
 *   onChange  — (e) => void  OR  (value) => void  (handles both)
 *   required  — boolean
 *   children  — for <select>, pass <option> elements as children
 *   rows      — for textarea
 *   ...rest   — forwarded to the native element
 */
export default function FormField({
  label,
  type = 'text',
  value,
  onChange,
  required = false,
  children,
  rows = 4,
  className = '',
  ...rest
}) {
  const inputClass = `w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-[#10B981] outline-none ${className}`;

  const handleChange = (e) => {
    if (typeof onChange === 'function') onChange(e);
  };

  return (
    <div>
      {label && (
        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{label}</label>
      )}
      {type === 'select' ? (
        <select value={value} onChange={handleChange} required={required} className={inputClass} {...rest}>
          {children}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          value={value}
          onChange={handleChange}
          required={required}
          rows={rows}
          className={`${inputClass} resize-none`}
          {...rest}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={handleChange}
          required={required}
          className={inputClass}
          {...rest}
        />
      )}
    </div>
  );
}
