import React from 'react';
import { colors, typography, spacing } from '../tokens';

export function Card({ title, description, author, children, style }) {
  return (
    <div
      style={{
        background: colors.primary,
        borderRadius: 16,
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        padding: spacing.lg,
        margin: spacing.md,
        color: colors.secondary,
        ...style,
      }}
    >
      {title && (
        <h3 style={{
          fontFamily: typography.fontFamily,
          fontWeight: typography.fontWeightLight,
          fontSize: typography.fontSizeMd,
          margin: 0,
        }}>{title}</h3>
      )}
      {description && (
        <p style={{
          fontFamily: typography.fontFamily,
          fontSize: typography.fontSizeSm,
          color: colors.accent,
          margin: '8px 0 0 0',
        }}>{description}</p>
      )}
      {children}
      {author && (
        <div style={{
          marginTop: spacing.md,
          fontSize: typography.fontSizeXs,
          color: colors.border,
        }}>By {author}</div>
      )}
      <div style={{
        marginTop: spacing.md,
        borderTop: `1px solid ${colors.divider}`,
      }} />
    </div>
  );
}

export default Card;
