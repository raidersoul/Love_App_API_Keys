
import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../../config';
import { ButtonProps } from '../../types';

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
}) => {
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: THEME.borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      ...THEME.shadows.sm,
    };

    // Size variations
    const sizeStyles = {
      sm: { paddingHorizontal: 16, paddingVertical: 8, minHeight: 36 },
      md: { paddingHorizontal: 24, paddingVertical: 12, minHeight: 48 },
      lg: { paddingHorizontal: 32, paddingVertical: 16, minHeight: 56 },
    };

    // Variant styles
    const variantStyles = {
      primary: {
        backgroundColor: disabled ? THEME.colors.textSecondary : THEME.colors.primary,
      },
      secondary: {
        backgroundColor: disabled ? THEME.colors.textSecondary : THEME.colors.secondary,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: disabled ? THEME.colors.textSecondary : THEME.colors.primary,
      },
      ghost: {
        backgroundColor: 'transparent',
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      width: fullWidth ? '100%' : 'auto',
      opacity: disabled ? 0.6 : 1,
    };
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontFamily: THEME.fonts.bodySemiBold,
      textAlign: 'center',
    };

    // Size variations
    const sizeStyles = {
      sm: { fontSize: 14 },
      md: { fontSize: 16 },
      lg: { fontSize: 18 },
    };

    // Variant styles
    const variantStyles = {
      primary: { color: THEME.colors.surface },
      secondary: { color: THEME.colors.surface },
      outline: { color: disabled ? THEME.colors.textSecondary : THEME.colors.primary },
      ghost: { color: disabled ? THEME.colors.textSecondary : THEME.colors.text },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  const iconSize = size === 'sm' ? 16 : size === 'md' ? 20 : 24;
  const iconColor = variant === 'outline' || variant === 'ghost' 
    ? (disabled ? THEME.colors.textSecondary : THEME.colors.primary)
    : THEME.colors.surface;

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} size={iconSize} />
      ) : (
        <>
          {icon && (
            <Ionicons
              name={icon as any}
              size={iconSize}
              color={iconColor}
              style={{ marginRight: title ? 8 : 0 }}
            />
          )}
          {title && <Text style={getTextStyle()}>{title}</Text>}
        </>
      )}
    </TouchableOpacity>
  );
};
