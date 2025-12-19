import React, { useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  GestureResponderEvent,
  Platform,
  Pressable,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Tooltip } from '@/components/ui/tooltip';

export function ExpandableFAB({
  onAddTransaction,
  onAddAccount,
}: {
  onAddTransaction: (e?: GestureResponderEvent) => void;
  onAddAccount: (e?: GestureResponderEvent) => void;
}) {
  const [open, setOpen] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [focusedButton, setFocusedButton] = useState<string | null>(null);
  const [anchorAccount, setAnchorAccount] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [anchorTransaction, setAnchorTransaction] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const anim = useRef(new Animated.Value(0)).current; // 0 closed, 1 open

  function toggle() {
    const toValue = open ? 0 : 1;
    Animated.spring(anim, { toValue, useNativeDriver: true }).start();
    Haptics.selectionAsync();
    setOpen(!open);
  }

  async function handleAddTransaction(e?: GestureResponderEvent) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onAddTransaction?.(e);
    // close after action
    Animated.timing(anim, { toValue: 0, duration: 150, useNativeDriver: true }).start();
    setOpen(false);
  }

  async function handleAddAccount(e?: GestureResponderEvent) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onAddAccount?.(e);
    Animated.timing(anim, { toValue: 0, duration: 150, useNativeDriver: true }).start();
    setOpen(false);
  }

  function onKey(e: any, cb: (e?: GestureResponderEvent) => void) {
    if (e?.key === 'Enter' || e?.key === ' ') {
      e.preventDefault?.();
      cb();
    }
  }

  const addTxTranslate = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -70] });
  const addAcTranslate = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -130] });
  const rotate = anim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '45deg'] });
  const backdropOpacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.6] });

  return (
    <View pointerEvents="box-none" style={styles.container}>
      {/* backdrop */}
      <Animated.View
        pointerEvents={open ? 'auto' : 'none'}
        style={[styles.backdrop, { opacity: backdropOpacity }]}
      >
        <Pressable
          accessibilityLabel={open ? 'Dismiss actions' : 'Open actions'}
          accessibilityRole="button"
          style={{ flex: 1 }}
          onPress={() => {
            // close
            Animated.timing(anim, { toValue: 0, duration: 150, useNativeDriver: true }).start();
            setOpen(false);
          }}
          {...(Platform.OS === 'web' ? ({ onKeyDown: (e: any) => onKey(e, () => setOpen(false)) } as any) : {})}
        />
      </Animated.View>

      <Animated.View
        style={[styles.action, { transform: [{ translateY: addAcTranslate }] }]}
        accessible
        accessibilityRole="button"
        accessibilityLabel="Add account"
      >
        <Pressable
          style={[styles.mini, focusedButton === 'add-account' && styles.miniFocused]}
          onPress={handleAddAccount}
          onMouseEnter={() => Platform.OS === 'web' && setHoverLabel('Add account')}
          onMouseLeave={() => Platform.OS === 'web' && setHoverLabel(null)}
          onLayout={(e) => {
            const { x, y, width, height } = e.nativeEvent.layout;
            setAnchorAccount({ x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) });
          }}
          onFocus={() => {
            setHoverLabel('Add account');
            setFocusedButton('add-account');
          }}
          onBlur={() => {
            setHoverLabel(null);
            setFocusedButton(null);
          }}
          {...(Platform.OS === 'web' ? ({ onKeyDown: (e: any) => onKey(e, handleAddAccount) } as any) : {})}
          accessibilityLabel="Add account"
          accessibilityRole="button"
          {...(Platform.OS === 'web' ? ({ title: 'Add account', tabIndex: 0, 'aria-describedby': 'expandable-fab-tooltip' } as any) : {})}
        >
          <IconSymbol name="wallet.pass" size={20} color="#0a7ea4" />
        </Pressable>
      </Animated.View>

      <Animated.View
        style={[styles.action, { transform: [{ translateY: addTxTranslate }] }]}
        accessible
        accessibilityRole="button"
        accessibilityLabel="Add transaction"
      >
        <Pressable
          style={[styles.mini, focusedButton === 'add-transaction' && styles.miniFocused]}
          onPress={handleAddTransaction}
          onMouseEnter={() => Platform.OS === 'web' && setHoverLabel('Add transaction')}
          onMouseLeave={() => Platform.OS === 'web' && setHoverLabel(null)}
          onLayout={(e) => {
            const { x, y, width, height } = e.nativeEvent.layout;
            setAnchorTransaction({ x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) });
          }}
          onFocus={() => {
            setHoverLabel('Add transaction');
            setFocusedButton('add-transaction');
          }}
          onBlur={() => {
            setHoverLabel(null);
            setFocusedButton(null);
          }}
          {...(Platform.OS === 'web' ? ({ onKeyDown: (e: any) => onKey(e, handleAddTransaction) } as any) : {})}
          accessibilityLabel="Add transaction"
          accessibilityRole="button"
          {...(Platform.OS === 'web' ? ({ title: 'Add transaction', tabIndex: 0, 'aria-describedby': 'expandable-fab-tooltip' } as any) : {})}
        >
          <IconSymbol name="paperplane.fill" size={20} color="#0a7ea4" />
        </Pressable>
      </Animated.View>

      { (Platform.OS === 'web' && (hoverLabel || focusedButton)) ? (
        <View style={styles.tooltipContainer} pointerEvents="none">
          <Tooltip
            text={hoverLabel || (focusedButton === 'add-account' ? 'Add account' : 'Add transaction')}
            visible={true}
            id="expandable-fab-tooltip"
            placement="top"
            offset={{ x: 0, y: focusedButton === 'add-account' ? 130 : 80 }}
            anchor={focusedButton === 'add-account' ? anchorAccount : anchorTransaction}
            testID="expandable-fab-tooltip"
          />
        </View>
      ) : null} 

      <Animated.View style={{ transform: [{ rotate }] }}>
        <Pressable
          style={styles.fab}
          onPress={toggle}
          {...(Platform.OS === 'web' ? ({ onKeyDown: (e: any) => onKey(e, toggle) } as any) : {})}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel={open ? 'Close quick actions' : 'Open quick actions'}
          accessibilityHint="Opens quick actions to add transaction or account"
          {...(Platform.OS === 'web' ? ({ tabIndex: 0 } as any) : {})}
        >
          <Text style={styles.fabLabel}>＋</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    alignItems: 'center',
  },
  backdrop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#000',
  },
  action: {
    position: 'absolute',
    right: 0,
  },
  mini: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  miniFocused: {
    borderColor: '#0a7ea4',
    borderWidth: 2,
    shadowColor: '#0a7ea4',
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  miniLabel: {
    fontSize: 18,
    color: '#0a7ea4',
    fontWeight: '600',
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  fabLabel: {
    color: 'white',
    fontSize: 28,
    lineHeight: 28,
  },
  tooltipContainer: {
    position: 'absolute',
    bottom: 96,
    right: 80,
    alignItems: 'center',
  },
  tooltip: {
    backgroundColor: 'rgba(0,0,0,0.75)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  tooltipText: {
    color: 'white',
    fontSize: 12,
  },
});
