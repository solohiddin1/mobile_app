// export { SimpleAvatar, AvatarFallback, AvatarImage };
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { ThemedText } from '../themed-text';
import AvatarImage from 'react-native-paper/lib/typescript/components/Avatar/AvatarImage';

interface AvatarProps {
  uri?: string;
  fallback?: string;
  size?: number;
}

export function SimpleAvatar({ uri, fallback = 'U', size = 50 }: AvatarProps) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      {uri ? (
        <Image 
          source={{ uri }} 
          style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
        />
      ) : (
        <View style={styles.fallback}>
          <ThemedText style={styles.fallbackText}>{fallback}</ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: '#ccc',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#6366f1',
  },
  fallbackText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
});