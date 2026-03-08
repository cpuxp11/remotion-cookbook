import React from 'react';
import { COLORS, FONTS } from './constants';

interface AppWindowProps {
  title?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  bg?: string;
}

export const AppWindow: React.FC<AppWindowProps> = ({
  title,
  children,
  style,
  bg = COLORS.surface,
}) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.bg,
        ...style,
      }}
    >
      <div
        style={{
          width: 1020,
          height: 640,
          borderRadius: 12,
          border: `1px solid ${COLORS.border}`,
          backgroundColor: bg,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        }}
      >
        {/* Title bar */}
        <div
          style={{
            height: 40,
            backgroundColor: COLORS.surface,
            borderBottom: `1px solid ${COLORS.border}`,
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 16,
            paddingRight: 16,
            flexShrink: 0,
          }}
        >
          {/* Traffic light dots */}
          <div style={{ display: 'flex', gap: 8 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: '#ef4444',
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: '#fbbf24',
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: '#4ade80',
              }}
            />
          </div>
          {title && (
            <div
              style={{
                flex: 1,
                textAlign: 'center',
                fontFamily: FONTS.ui,
                fontSize: 13,
                color: COLORS.muted,
                fontWeight: 500,
              }}
            >
              {title}
            </div>
          )}
          {title && <div style={{ width: 60 }} />}
        </div>
        {/* Content area */}
        <div
          style={{
            flex: 1,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
