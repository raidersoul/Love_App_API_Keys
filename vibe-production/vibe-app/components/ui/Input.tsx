
import React from 'react';
import {
  View,
  TextInput,
  Text,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../../config';
import { InputProps } from '../../types';

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  disabled = false,
  multiline = false,
  numberOfLines = 1,
  icon,
  secureTextEntry = false,
}) => {
  const getContainerStyle = (): ViewStyle => ({
    marginBottom: THEME.spacing.md,
  });

  const getLabelStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 14,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xs,
  });

  const getInputContainerStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: multiline ? 'flex-start' : 'center',
    backgroundColor: THEME.colors.background,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: error ? THEME.colors.error : THEME.colors.border,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: multiline ? THEME.spacing.md : THEME.spacing.sm,
    minHeight: multiline ? 100 : 48,
  });

  const getInputStyle = (): TextStyle => ({
    flex: 1,
    fontFamily: THEME.fonts.body,
    fontSize: 16,
    color: THEME.colors.text,
    paddingLeft: icon ? THEME.spacing.sm : 0,
    textAlignVertical: multiline ? 'top' : 'center',
  });

  const getErrorStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 12,
    color: THEME.colors.error,
    marginTop: THEME.spacing.xs,
  });

  return (
    <View style={getContainerStyle()}>
      {label && <Text style={getLabelStyle()}>{label}</Text>}
      
      <View style={getInputContainerStyle()}>
        {icon && (
          <Ionicons
            name={icon as any}
            size={20}
            color={THEME.colors.textSecondary}
          />
        )}
        
        <TextInput
          style={getInputStyle()}
          placeholder={placeholder}
          placeholderTextColor={THEME.colors.textSecondary}
          value={value}
          onChangeText={onChangeText}
          editable={!disabled}
          multiline={multiline}
          numberOfLines={numberOfLines}
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      
      {error && <Text style={getErrorStyle()}>{error}</Text>}
    </View>
  );
};
