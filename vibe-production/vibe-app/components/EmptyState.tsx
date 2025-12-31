
import React from 'react';
import {
  View,
  Text,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from './ui/Button';
import { THEME } from '../config';

interface EmptyStateProps {
  icon: string;
  title: string;
  subtitle: string;
  actionTitle?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  subtitle,
  actionTitle,
  onAction,
}) => {
  const getContainerStyle = (): ViewStyle => ({
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: THEME.spacing.xl,
  });

  const getIconContainerStyle = (): ViewStyle => ({
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${THEME.colors.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing.lg,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 20,
    color: THEME.colors.text,
    textAlign: 'center',
    marginBottom: THEME.spacing.sm,
  });

  const getSubtitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 16,
    color: THEME.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: actionTitle ? THEME.spacing.xl : 0,
  });

  return (
    <View style={getContainerStyle()}>
      <View style={getIconContainerStyle()}>
        <Ionicons
          name={icon as any}
          size={40}
          color={THEME.colors.primary}
        />
      </View>

      <Text style={getTitleStyle()}>{title}</Text>
      <Text style={getSubtitleStyle()}>{subtitle}</Text>

      {actionTitle && onAction && (
        <Button
          title={actionTitle}
          onPress={onAction}
          variant="primary"
          size="lg"
        />
      )}
    </View>
  );
};
