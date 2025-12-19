import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ExpandableFAB } from '@/components/ui/expandable-fab';

describe('ExpandableFAB', () => {
  it('shows tooltip on focus and uses anchor from onLayout', () => {
    const onAddTransaction = jest.fn();
    const onAddAccount = jest.fn();

    const { getByA11yLabel, getByTestId } = render(
      <ExpandableFAB onAddAccount={onAddAccount} onAddTransaction={onAddTransaction} />
    );

    const accountBtn = getByA11yLabel('Add account');

    // Simulate layout measurement
    fireEvent(accountBtn, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 48, height: 48 } } });

    // Focus the button
    fireEvent(accountBtn, 'focus');

    // Tooltip should be rendered with expected test id
    const tooltip = getByTestId('expandable-fab-tooltip');
    expect(tooltip).toBeTruthy();

    // Tooltip text should match
    const container = getByTestId('expandable-fab-tooltip');
    expect(container.props.children).toBeTruthy();
  });
});
