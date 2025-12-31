
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaContainer } from '../components/ui/SafeAreaContainer';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { THEME } from '../config';
import { DateIdea, SavedDateIdea } from '../types';
import { useApp } from '../context/AppContext';
import { sharingService } from '../services/sharingService';

interface IdeaDetailScreenProps {
  navigation: any;
  route: {
    params: {
      idea: DateIdea | SavedDateIdea;
    };
  };
}

export const IdeaDetailScreen: React.FC<IdeaDetailScreenProps> = ({ navigation, route }) => {
  const { idea } = route.params;
  const { saveIdea, unsaveIdea, updateSavedIdea } = useApp();
  
  const [notes, setNotes] = useState((idea as SavedDateIdea).notes || '');
  const [rating, setRating] = useState((idea as SavedDateIdea).userRating || 0);
  const [isEditing, setIsEditing] = useState(false);

  const isSavedIdea = 'savedAt' in idea;

  const handleSave = async () => {
    try {
      if (isSavedIdea) {
        await updateSavedIdea(idea.id, { notes, userRating: rating });
        setIsEditing(false);
      } else {
        await saveIdea(idea, notes);
      }
      Alert.alert('Success', 'Idea saved successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save idea. Please try again.');
    }
  };

  const handleUnsave = async () => {
    Alert.alert(
      'Remove from Saved',
      'Are you sure you want to remove this idea from your saved list?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              await unsaveIdea(idea.id);
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to remove idea. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleShare = async () => {
    await sharingService.shareIdea(idea);
  };

  const handleRateIdea = (newRating: number) => {
    setRating(newRating);
    if (isSavedIdea && !isEditing) {
      updateSavedIdea(idea.id, { userRating: newRating });
    }
  };

  const getHeaderStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: THEME.spacing.lg,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.heading,
    fontSize: 28,
    color: THEME.colors.text,
    flex: 1,
    marginRight: THEME.spacing.md,
  });

  const getSectionTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 18,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.md,
  });

  const getDescriptionStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 16,
    color: THEME.colors.text,
    lineHeight: 24,
    marginBottom: THEME.spacing.lg,
  });

  const getMetaRowStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
  });

  const getMetaLabelStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodySemiBold,
    fontSize: 14,
    color: THEME.colors.textSecondary,
    width: 80,
  });

  const getMetaValueStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 14,
    color: THEME.colors.text,
    flex: 1,
  });

  const getWhyItFitsStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 15,
    color: THEME.colors.text,
    lineHeight: 22,
    fontStyle: 'italic',
    backgroundColor: `${THEME.colors.secondary}10`,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.secondary,
  });

  const getProTipsStyle = (): ViewStyle => ({
    marginBottom: THEME.spacing.lg,
  });

  const getProTipItemStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: THEME.spacing.sm,
  });

  const getProTipTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 14,
    color: THEME.colors.text,
    flex: 1,
    marginLeft: THEME.spacing.sm,
    lineHeight: 20,
  });

  const getTaglineStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 18,
    color: THEME.colors.primary,
    textAlign: 'center',
    fontStyle: 'italic',
    marginVertical: THEME.spacing.lg,
  });

  const getRatingContainerStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing.md,
  });

  const getActionButtonsStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: THEME.spacing.md,
    marginTop: THEME.spacing.lg,
  });

  const budgetColor = {
    '$': THEME.colors.success,
    '$$': THEME.colors.secondary,
    '$$$': THEME.colors.warning,
    '$$$$': THEME.colors.error,
  }[idea.budget] || THEME.colors.textSecondary;

  return (
    <SafeAreaContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={getHeaderStyle()}>
          <Text style={getTitleStyle()}>{idea.title}</Text>
          <View style={{
            backgroundColor: `${budgetColor}20`,
            paddingHorizontal: THEME.spacing.sm,
            paddingVertical: THEME.spacing.xs,
            borderRadius: THEME.borderRadius.sm,
          }}>
            <Text style={{
              fontFamily: THEME.fonts.bodySemiBold,
              fontSize: 14,
              color: budgetColor,
            }}>
              {idea.budget}
            </Text>
          </View>
        </View>

        <Text style={getDescriptionStyle()}>{idea.description}</Text>

        <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
          <Text style={getSectionTitleStyle()}>Details</Text>
          
          <View style={getMetaRowStyle()}>
            <Text style={getMetaLabelStyle()}>⏰ Timeline:</Text>
            <Text style={getMetaValueStyle()}>{idea.timeline}</Text>
          </View>
          
          <View style={getMetaRowStyle()}>
            <Text style={getMetaLabelStyle()}>📍 Location:</Text>
            <Text style={getMetaValueStyle()}>{idea.location}</Text>
          </View>
          
          <View style={getMetaRowStyle()}>
            <Text style={getMetaLabelStyle()}>💰 Budget:</Text>
            <Text style={getMetaValueStyle()}>{idea.budget}</Text>
          </View>
          
          <View style={getMetaRowStyle()}>
            <Text style={getMetaLabelStyle()}>🎯 Type:</Text>
            <Text style={getMetaValueStyle()}>{idea.dateType}</Text>
          </View>
        </Card>

        <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
          <Text style={getSectionTitleStyle()}>Why This Fits</Text>
          <Text style={getWhyItFitsStyle()}>✨ {idea.whyItFits}</Text>
        </Card>

        {idea.proTips && idea.proTips.length > 0 && (
          <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
            <Text style={getSectionTitleStyle()}>Pro Tips</Text>
            <View style={getProTipsStyle()}>
              {idea.proTips.map((tip, index) => (
                <View key={index} style={getProTipItemStyle()}>
                  <Ionicons name="bulb-outline" size={16} color={THEME.colors.warning} />
                  <Text style={getProTipTextStyle()}>{tip}</Text>
                </View>
              ))}
            </View>
          </Card>
        )}

        <Text style={getTaglineStyle()}>"{idea.emotionalTagline}"</Text>

        {isSavedIdea && (
          <>
            <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
              <Text style={getSectionTitleStyle()}>Your Rating</Text>
              <View style={getRatingContainerStyle()}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity
                    key={star}
                    onPress={() => handleRateIdea(star)}
                    style={{ padding: 4 }}
                  >
                    <Ionicons
                      name={star <= rating ? "star" : "star-outline"}
                      size={32}
                      color={star <= rating ? THEME.colors.warning : THEME.colors.textSecondary}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </Card>

            <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: THEME.spacing.md,
              }}>
                <Text style={getSectionTitleStyle()}>Your Notes</Text>
                <Button
                  title={isEditing ? "Cancel" : "Edit"}
                  onPress={() => {
                    setIsEditing(!isEditing);
                    if (isEditing) {
                      setNotes((idea as SavedDateIdea).notes || '');
                    }
                  }}
                  variant="ghost"
                  size="sm"
                  icon={isEditing ? "close" : "create-outline"}
                />
              </View>

              {isEditing ? (
                <>
                  <Input
                    placeholder="Add your thoughts, modifications, or experiences..."
                    value={notes}
                    onChangeText={setNotes}
                    multiline
                    numberOfLines={4}
                  />
                  <Button
                    title="Save Notes"
                    onPress={handleSave}
                    variant="primary"
                    size="md"
                    fullWidth
                    icon="save-outline"
                  />
                </>
              ) : (
                <Text style={{
                  fontFamily: THEME.fonts.body,
                  fontSize: 14,
                  color: notes ? THEME.colors.text : THEME.colors.textSecondary,
                  lineHeight: 20,
                  fontStyle: notes ? 'normal' : 'italic',
                }}>
                  {notes || 'No notes yet. Tap Edit to add your thoughts!'}
                </Text>
              )}
            </Card>
          </>
        )}

        <View style={getActionButtonsStyle()}>
          {!isSavedIdea ? (
            <Button
              title="Save Idea"
              onPress={handleSave}
              variant="secondary"
              size="md"
              icon="heart-outline"
              style={{ flex: 1 }}
            />
          ) : (
            <Button
              title="Remove"
              onPress={handleUnsave}
              variant="outline"
              size="md"
              icon="trash-outline"
              style={{ flex: 1 }}
            />
          )}
          
          <Button
            title="Share"
            onPress={handleShare}
            variant="primary"
            size="md"
            icon="share-outline"
            style={{ flex: 1 }}
          />
        </View>

        <View style={{ height: THEME.spacing.xl }} />
      </ScrollView>
    </SafeAreaContainer>
  );
};

// Fix for TouchableOpacity import
const TouchableOpacity = require('react-native').TouchableOpacity;
