export type Rect = { x: number; y: number; width: number; height: number };

export function computeTooltipPosition(
  anchor: Rect,
  measured: { width: number; height: number },
  placement: 'top' | 'bottom' | 'left' | 'right',
  offset = { x: 0, y: 0 }
): { left: number; top: number } {
  const centerX = anchor.x + anchor.width / 2;
  if (placement === 'top') {
    return {
      left: Math.round(centerX - measured.width / 2 + offset.x),
      top: Math.round(anchor.y - measured.height - 8 + offset.y),
    };
  }

  if (placement === 'bottom') {
    return {
      left: Math.round(centerX - measured.width / 2 + offset.x),
      top: Math.round(anchor.y + anchor.height + 8 + offset.y),
    };
  }

  if (placement === 'left') {
    return {
      left: Math.round(anchor.x - measured.width - 8 + offset.x),
      top: Math.round(anchor.y + anchor.height / 2 - measured.height / 2 + offset.y),
    };
  }

  // right
  return {
    left: Math.round(anchor.x + anchor.width + 8 + offset.x),
    top: Math.round(anchor.y + anchor.height / 2 - measured.height / 2 + offset.y),
  };
}

export default computeTooltipPosition;
