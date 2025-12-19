import React from 'react';
import { StyleSheet, TouchableOpacity, Text } from 'react-native';

export function FloatingActionButton({ onPress, label = '+' }: { onPress: () => void; label?: string }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 16,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a7ea4',
    elevation: 4,
  },
  label: {
    color: 'white',
    fontSize: 28,
    lineHeight: 28,
  },
});
