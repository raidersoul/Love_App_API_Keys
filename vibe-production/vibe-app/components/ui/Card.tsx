
import React from 'react';
import {
  View,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { THEME } from '../../config';
import { CardProps } from '../../types';

export const Card: React.FC<CardProps> = ({
  children,
  style,
  shadow = 'md',
  padding = 'md',
  onPress,
}) => {
  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      backgroundColor: THEME.colors.surface,
      borderRadius: THEME.borderRadius.lg,
      ...THEME.shadows[shadow],
    };

    const paddingStyles = {
      sm: { padding: THEME.spacing.sm },
      md: { padding: THEME.spacing.md },
      lg: { padding: THEME.spacing.lg },
    };

    return {
      ...baseStyle,
      ...paddingStyles[padding],
      ...style,
    };
  };

  if (onPress) {
    return (
      <TouchableOpacity
        style={getCardStyle()}
        onPress={onPress}
        activeOpacity={0.9}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={getCardStyle()}>
      {children}
    </View>
  );
};
