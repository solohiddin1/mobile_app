import React from 'react';
import { TouchableOpacity, Linking } from 'react-native';
import { SimpleAvatar } from './avatar';

interface ClickableAvatarProps {
  uri?: string;
  fallback?: string;
  size?: number;
  href: string;
}

export function ClickableAvatar({ uri, fallback, size, href }: ClickableAvatarProps) {
  const handlePress = () => {
    Linking.openURL(href);
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <SimpleAvatar uri={uri} fallback={fallback} size={size} />
    </TouchableOpacity>
  );
}