import React from 'react';
import { Button, Input, Card } from '../design-system/components';
import { colors, typography, spacing } from '../design-system/tokens';

export default function DesignSystemPreview() {
  return (
    <div style={{ fontFamily: typography.fontFamily, background: colors.background, minHeight: '100vh', padding: spacing.xl }}>
      <h1 style={{ color: colors.secondary }}>Design System 预览</h1>
      <section>
        <h2>Colors</h2>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {Object.entries(colors).map(([name, value]) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, background: value, border: '1px solid #ccc', borderRadius: 8 }} />
              <span style={{ fontSize: 12, color: colors.secondary, marginTop: 4 }}>{name}</span>
              <span style={{ fontSize: 12, color: colors.accent }}>{value}</span>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Typography</h2>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontWeight: typography.fontWeightLight, fontSize: typography.fontSizeXl }}>标题示例（Light）</div>
            <div style={{ fontWeight: typography.fontWeightRegular, fontSize: typography.fontSizeMd }}>正文示例（Regular）</div>
            <div style={{ fontWeight: typography.fontWeightRegular, fontSize: typography.fontSizeXs }}>辅助文字（Xs）</div>
          </div>
        </div>
      </section>
      <section>
        <h2>Spacing</h2>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {Object.entries(spacing).map(([name, value]) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ width: value, height: 16, background: colors.primary, border: '1px solid #ccc', borderRadius: 4 }} />
              <span style={{ fontSize: 12, color: colors.secondary, marginTop: 4 }}>{name}</span>
              <span style={{ fontSize: 12, color: colors.accent }}>{value}px</span>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Components</h2>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
          <Button>主按钮</Button>
          <Button variant="outline">描边按钮</Button>
          <Input placeholder="输入框示例" />
          <Card title="卡片标题" description="卡片描述" author="作者名">
            <div style={{ marginTop: 8 }}>自定义内容区域</div>
          </Card>
        </div>
      </section>
    </div>
  );
}
