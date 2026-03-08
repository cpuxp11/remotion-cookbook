import React from 'react';
import { COLOR, FONT } from '../theme';

type MacWindowProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  scale?: number;
  children?: React.ReactNode;
};

export const MacWindow: React.FC<MacWindowProps> = ({
  x,
  y,
  width,
  height,
  title,
  scale = 1,
  children,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: COLOR.surface,
        boxShadow:
          '0 8px 32px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.10)',
      }}
    >
      {/* Title Bar */}
      <div
        style={{
          height: 52,
          backgroundColor: '#E8E8EA',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 18,
          gap: 10,
          flexShrink: 0,
        }}
      >
        {/* Traffic light dots */}
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: '#FF5F57',
          }}
        />
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: '#FEBC2E',
          }}
        />
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: '#28C840',
          }}
        />
        <span
          style={{
            marginLeft: 'auto',
            marginRight: 'auto',
            paddingRight: 56,
            fontFamily: FONT.body,
            fontSize: 20,
            fontWeight: 500,
            color: '#3A3A3C',
          }}
        >
          {title}
        </span>
      </div>

      {/* Content Area */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: height - 52,
          overflow: 'hidden',
          backgroundColor: COLOR.surface,
        }}
      >
        {children}
      </div>
    </div>
  );
};
