import computeTooltipPosition from '@/components/ui/tooltip-utils';

describe('computeTooltipPosition', () => {
  it('computes top placement correctly', () => {
    const anchor = { x: 10, y: 20, width: 48, height: 48 };
    const measured = { width: 80, height: 28 };
    const pos = computeTooltipPosition(anchor, measured, 'top', { x: 0, y: 0 });
    expect(pos.left).toBe(-6);
    expect(pos.top).toBe(-16);
  });

  it('computes bottom placement correctly', () => {
    const anchor = { x: 10, y: 20, width: 48, height: 48 };
    const measured = { width: 80, height: 28 };
    const pos = computeTooltipPosition(anchor, measured, 'bottom', { x: 0, y: 0 });
    expect(pos.left).toBe(-6);
    expect(pos.top).toBe(76);
  });

  it('computes left placement and respects offset', () => {
    const anchor = { x: 50, y: 60, width: 40, height: 40 };
    const measured = { width: 70, height: 30 };
    const pos = computeTooltipPosition(anchor, measured, 'left', { x: 5, y: -2 });
    expect(pos.left).toBe(50 - 70 - 8 + 5);
    expect(pos.top).toBe(Math.round(60 + 20 - 15 - 2));
  });

  it('computes right placement correctly', () => {
    const anchor = { x: 0, y: 0, width: 48, height: 48 };
    const measured = { width: 40, height: 20 };
    const pos = computeTooltipPosition(anchor, measured, 'right', { x: 3, y: 0 });
    expect(pos.left).toBe(0 + 48 + 8 + 3);
    expect(pos.top).toBe(Math.round(0 + 24 - 10));
  });
});
