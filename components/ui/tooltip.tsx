import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export function Tooltip({
  text,
  visible,
  style,
  offset = { x: 0, y: 0 },
  placement = 'top',
  id,
  arrow = true,
  anchor,
  testID,
}: {
  text: string;
  visible: boolean;
  style?: ViewStyle;
  offset?: { x: number; y: number };
  placement?: 'top' | 'bottom' | 'left' | 'right';
  id?: string;
  arrow?: boolean;
  anchor?: { x: number; y: number; width: number; height: number } | null;
  testID?: string;
}) {
  const anim = useRef(new Animated.Value(0)).current;
  const colorScheme = useColorScheme();
  const bg = Colors[colorScheme ?? 'light'].text; // dark bg uses text color to contrast
  const defaultId = useRef('tooltip-' + Math.random().toString(36).slice(2)).current;
  const nativeId = id ?? defaultId;
  const [measured, setMeasured] = React.useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    Animated.timing(anim, { toValue: visible ? 1 : 0, duration: 160, useNativeDriver: true }).start();
  }, [visible, anim]);

  if (!text) return null;

  // compute absolute position when anchor and measurements available
  const absoluteStyle: any = { position: 'absolute' };
  if (anchor && measured) {
    const pos = require('./tooltip-utils').computeTooltipPosition(anchor, measured, placement, offset);
    absoluteStyle.left = pos.left;
    absoluteStyle.top = pos.top;
  }

  return (
    <Animated.View
      pointerEvents="none"
      {...(Platform.OS === 'web' ? ({ nativeID: nativeId, accessibilityRole: 'tooltip' as any } as any) : {})}
      testID={testID ?? 'tooltip-container'}
      style={[styles.container, style, { opacity: anim }, absoluteStyle]}
    >
      <View
        testID="tooltip-bubble"
        style={[styles.bubble, { backgroundColor: bg }]}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          if (!measured || measured.width !== width || measured.height !== height) setMeasured({ width, height });
        }}
      >
        <Text style={[styles.text, { color: 'white' }]}>{text}</Text>
      </View>
      {arrow ? <View style={[styles.arrow, placement === 'bottom' && styles.arrowDown]} /> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    alignItems: 'center',
  },
  bubble: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  text: {
    fontSize: 12,
  },
  arrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'rgba(0,0,0,0.75)',
    marginTop: -2,
    transform: [{ rotate: '180deg' }],
  },
  arrowDown: {
    transform: [{ rotate: '0deg' }],
    marginTop: 2,
  },
});
