import React from 'react';
import { colors, typography, spacing } from '../tokens';

export function Button({ variant = 'primary', children, ...rest }) {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    padding: '0 20px',
    borderRadius: 9999,
    fontFamily: typography.fontFamily,
    fontWeight: typography.fontWeightRegular,
    fontSize: typography.fontSizeSm,
    lineHeight: typography.lineHeightTight,
    cursor: 'pointer',
    border: 'none',
    outline: 'none',
    transition: 'background 0.2s, color 0.2s, border 0.2s',
  };
  const variants = {
    primary: {
      background: colors.primary,
      color: colors.secondary,
    },
    outline: {
      background: 'transparent',
      color: colors.primary,
      border: `1px solid ${colors.border}`,
      padding: '1px 21px',
    },
  };
  return (
    <button
      style={{ ...baseStyle, ...(variants[variant] || variants.primary) }}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
