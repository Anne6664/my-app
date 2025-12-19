import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Tooltip } from '@/components/ui/tooltip';

describe('Tooltip', () => {
  it('positions relative to anchor when measured', () => {
    const anchor = { x: 10, y: 20, width: 48, height: 48 };
    const { getByTestId } = render(
      <Tooltip text="Hello" visible={true} anchor={anchor} placement="top" offset={{ x: 0, y: 0 }} />
    );

    // simulate bubble layout measurement
    const bubble = getByTestId('tooltip-bubble');
    fireEvent(bubble, 'layout', { nativeEvent: { layout: { width: 80, height: 28 } } });

    const container = getByTestId('tooltip-container');
    const style = container.props.style;

    // style is an array: find the absolute position object
    const pos = Array.isArray(style) ? style.find((s: any) => s && typeof s.left !== 'undefined') : style;

    expect(pos).toBeDefined();
    // centerX = 10 + 24 = 34; left = 34 - 80/2 = -6; top = 20 - 28 - 8 = -16
    expect(pos.left).toBe(-6);
    expect(pos.top).toBe(-16);
  });
});
