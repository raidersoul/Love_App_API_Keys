
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME, DATE_TYPES } from '../config';

interface DateTypeCardProps {
  dateType: keyof typeof DATE_TYPES;
  isSelected: boolean;
  onPress: () => void;
}

export const DateTypeCard: React.FC<DateTypeCardProps> = ({
  dateType,
  isSelected,
  onPress,
}) => {
  const config = DATE_TYPES[dateType];

  const getCardStyle = (): ViewStyle => ({
    borderRadius: THEME.borderRadius.lg,
    overflow: 'hidden',
    ...THEME.shadows.md,
    borderWidth: isSelected ? 3 : 0,
    borderColor: isSelected ? config.color : 'transparent',
    transform: [{ scale: isSelected ? 1.05 : 1 }],
  });

  const getContentStyle = (): ViewStyle => ({
    padding: THEME.spacing.lg,
    alignItems: 'center',
    minHeight: 140,
    justifyContent: 'center',
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 20,
    color: THEME.colors.surface,
    marginBottom: THEME.spacing.xs,
    textAlign: 'center',
  });

  const getSubtitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 14,
    color: THEME.colors.surface,
    textAlign: 'center',
    opacity: 0.9,
  });

  const getIconStyle = (): ViewStyle => ({
    marginBottom: THEME.spacing.sm,
    padding: THEME.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 50,
  });

  return (
    <TouchableOpacity
      style={getCardStyle()}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={[config.color, `${config.color}DD`]}
        style={getContentStyle()}
      >
        <View style={getIconStyle()}>
          <Ionicons
            name={config.icon as any}
            size={32}
            color={THEME.colors.surface}
          />
        </View>
        <Text style={getTitleStyle()}>{config.title}</Text>
        <Text style={getSubtitleStyle()}>{config.subtitle}</Text>
        
        {isSelected && (
          <View style={{
            position: 'absolute',
            top: THEME.spacing.sm,
            right: THEME.spacing.sm,
          }}>
            <Ionicons
              name="checkmark-circle"
              size={24}
              color={THEME.colors.surface}
            />
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};
