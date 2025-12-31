
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { THEME } from '../config';
import { DateIdea } from '../types';
import { sharingService } from '../services/sharingService';

interface IdeaCardProps {
  idea: DateIdea;
  onSave?: (idea: DateIdea) => void;
  onUnsave?: (ideaId: string) => void;
  onPress?: () => void;
  showActions?: boolean;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({
  idea,
  onSave,
  onUnsave,
  onPress,
  showActions = true,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const scaleValue = new Animated.Value(1);

  const handleSavePress = () => {
    if (isAnimating) return;

    setIsAnimating(true);
    
    // Heart animation
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setIsAnimating(false);
      if (idea.isSaved) {
        onUnsave?.(idea.id);
      } else {
        onSave?.(idea);
      }
    });
  };

  const handleShare = () => {
    sharingService.shareIdea(idea);
  };

  const getHeaderStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: THEME.spacing.md,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 18,
    color: THEME.colors.text,
    flex: 1,
    marginRight: THEME.spacing.sm,
  });

  const getDescriptionStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 15,
    color: THEME.colors.text,
    lineHeight: 22,
    marginBottom: THEME.spacing.md,
  });

  const getWhyItFitsStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 14,
    color: THEME.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: THEME.spacing.md,
  });

  const getMetaContainerStyle = (): ViewStyle => ({
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: THEME.spacing.md,
  });

  const getMetaChipStyle = (color: string): ViewStyle => ({
    backgroundColor: `${color}20`,
    borderRadius: THEME.borderRadius.sm,
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs / 2,
    marginRight: THEME.spacing.xs,
    marginBottom: THEME.spacing.xs,
  });

  const getMetaTextStyle = (color: string): TextStyle => ({
    fontFamily: THEME.fonts.bodySemiBold,
    fontSize: 12,
    color: color,
  });

  const getTaglineStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 14,
    color: THEME.colors.primary,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: showActions ? THEME.spacing.md : 0,
  });

  const getActionsStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  });

  const getBudgetColor = (budget: string): string => {
    const colors = {
      '$': THEME.colors.success,
      '$$': THEME.colors.secondary,
      '$$$': THEME.colors.warning,
      '$$$$': THEME.colors.error,
    };
    return colors[budget as keyof typeof colors] || THEME.colors.textSecondary;
  };

  const budgetColor = getBudgetColor(idea.budget);

  return (
    <Card onPress={onPress} shadow="md" padding="lg">
      <View style={getHeaderStyle()}>
        <Text style={getTitleStyle()}>{idea.title}</Text>
        <View style={getMetaChipStyle(budgetColor)}>
          <Text style={getMetaTextStyle(budgetColor)}>{idea.budget}</Text>
        </View>
      </View>

      <Text style={getDescriptionStyle()}>{idea.description}</Text>

      <Text style={getWhyItFitsStyle()}>
        ✨ Why it fits: {idea.whyItFits}
      </Text>

      <View style={getMetaContainerStyle()}>
        <View style={getMetaChipStyle(THEME.colors.secondary)}>
          <Text style={getMetaTextStyle(THEME.colors.secondary)}>
            ⏰ {idea.timeline}
          </Text>
        </View>
        <View style={getMetaChipStyle(THEME.colors.primary)}>
          <Text style={getMetaTextStyle(THEME.colors.primary)}>
            📍 {idea.location}
          </Text>
        </View>
      </View>

      <Text style={getTaglineStyle()}>"{idea.emotionalTagline}"</Text>

      {showActions && (
        <View style={getActionsStyle()}>
          <TouchableOpacity
            onPress={handleSavePress}
            disabled={isAnimating}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: THEME.spacing.sm,
            }}
          >
            <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
              <Ionicons
                name={idea.isSaved ? "heart" : "heart-outline"}
                size={24}
                color={idea.isSaved ? THEME.colors.error : THEME.colors.textSecondary}
              />
            </Animated.View>
            <Text style={{
              marginLeft: THEME.spacing.xs,
              fontFamily: THEME.fonts.bodyMedium,
              color: THEME.colors.textSecondary,
              fontSize: 14,
            }}>
              {idea.isSaved ? 'Saved' : 'Save'}
            </Text>
          </TouchableOpacity>

          <Button
            title="Share"
            onPress={handleShare}
            variant="outline"
            size="sm"
            icon="share-outline"
          />
        </View>
      )}
    </Card>
  );
};
