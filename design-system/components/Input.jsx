import React from 'react';
import { colors, typography, spacing } from '../tokens';

export function Input({ style, ...rest }) {
  return (
    <input
      style={{
        height: 40,
        padding: '0 16px',
        borderRadius: 8,
        border: `1px solid ${colors.border}`,
        fontFamily: typography.fontFamily,
        fontSize: typography.fontSizeSm,
        color: colors.secondary,
        background: colors.primary,
        outline: 'none',
        transition: 'border 0.2s',
        ...style,
      }}
      {...rest}
    />
  );
}

export default Input;
