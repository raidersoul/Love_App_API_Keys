
import React from 'react';
import {
  View,
  ViewStyle,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { THEME } from '../../config';

interface SafeAreaContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  backgroundColor?: string;
  padding?: boolean;
}

export const SafeAreaContainer: React.FC<SafeAreaContainerProps> = ({
  children,
  style,
  backgroundColor = THEME.colors.background,
  padding = true,
}) => {
  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor,
    ...(padding && { padding: THEME.spacing.md }),
    ...style,
  };

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={backgroundColor}
        translucent={false}
      />
      <SafeAreaView style={containerStyle}>
        {children}
      </SafeAreaView>
    </>
  );
};
