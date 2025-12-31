
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaContainer } from '../components/ui/SafeAreaContainer';
import { Button } from '../components/ui/Button';
import { IdeaCard } from '../components/IdeaCard';
import { EmptyState } from '../components/EmptyState';
import { THEME } from '../config';
import { useApp } from '../context/AppContext';
import { SavedDateIdea } from '../types';
import { sharingService } from '../services/sharingService';

interface SavedIdeasScreenProps {
  navigation: any;
}

export const SavedIdeasScreen: React.FC<SavedIdeasScreenProps> = ({ navigation }) => {
  const { savedIdeas, loadSavedIdeas, unsaveIdea } = useApp();
  const [selectedIdeas, setSelectedIdeas] = useState<string[]>([]);
  const [isSelectionMode, setIsSelectionMode] = useState(false);

  useEffect(() => {
    loadSavedIdeas();
  }, []);

  const handleIdeaPress = (idea: SavedDateIdea) => {
    if (isSelectionMode) {
      toggleIdeaSelection(idea.id);
    } else {
      navigation.navigate('IdeaDetail', { idea });
    }
  };

  const toggleIdeaSelection = (ideaId: string) => {
    setSelectedIdeas(prev => 
      prev.includes(ideaId) 
        ? prev.filter(id => id !== ideaId)
        : [...prev, ideaId]
    );
  };

  const handleSelectAll = () => {
    if (selectedIdeas.length === savedIdeas.length) {
      setSelectedIdeas([]);
    } else {
      setSelectedIdeas(savedIdeas.map(idea => idea.id));
    }
  };

  const handleDeleteSelected = () => {
    Alert.alert(
      'Delete Ideas',
      `Are you sure you want to delete ${selectedIdeas.length} saved idea${selectedIdeas.length === 1 ? '' : 's'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            for (const ideaId of selectedIdeas) {
              await unsaveIdea(ideaId);
            }
            setSelectedIdeas([]);
            setIsSelectionMode(false);
          },
        },
      ]
    );
  };

  const handleShareSelected = async () => {
    const ideasToShare = savedIdeas.filter(idea => selectedIdeas.includes(idea.id));
    await sharingService.shareMultipleIdeas(ideasToShare);
    setIsSelectionMode(false);
    setSelectedIdeas([]);
  };

  const handleCreateNew = () => {
    navigation.navigate('Generate');
  };

  const getHeaderStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.lg,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.heading,
    fontSize: 28,
    color: THEME.colors.text,
  });

  const getSelectionHeaderStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: THEME.spacing.sm,
    marginBottom: THEME.spacing.md,
    backgroundColor: `${THEME.colors.primary}10`,
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: THEME.spacing.md,
  });

  const getSelectionTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 14,
    color: THEME.colors.text,
  });

  const getSelectionActionsStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: THEME.spacing.md,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
  });

  const renderIdeaCard = ({ item }: { item: SavedDateIdea }) => (
    <View style={{ marginBottom: THEME.spacing.md }}>
      <IdeaCard
        idea={item}
        onUnsave={unsaveIdea}
        onPress={() => handleIdeaPress(item)}
        showActions={!isSelectionMode}
      />
      
      {isSelectionMode && (
        <TouchableOpacity
          style={{
            position: 'absolute',
            top: THEME.spacing.md,
            right: THEME.spacing.md,
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: selectedIdeas.includes(item.id) 
              ? THEME.colors.primary 
              : THEME.colors.surface,
            borderWidth: 2,
            borderColor: THEME.colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            ...THEME.shadows.sm,
          }}
          onPress={() => toggleIdeaSelection(item.id)}
        >
          {selectedIdeas.includes(item.id) && (
            <Ionicons name="checkmark" size={16} color={THEME.colors.surface} />
          )}
        </TouchableOpacity>
      )}
    </View>
  );

  if (savedIdeas.length === 0) {
    return (
      <SafeAreaContainer>
        <View style={getHeaderStyle()}>
          <Text style={getTitleStyle()}>Your Saved Vibes</Text>
        </View>
        
        <EmptyState
          icon="heart-outline"
          title="No saved ideas yet"
          subtitle="Your saved date ideas will appear here. Start by creating some personalized recommendations!"
          actionTitle="Create Date Ideas"
          onAction={handleCreateNew}
        />
      </SafeAreaContainer>
    );
  }

  return (
    <SafeAreaContainer>
      <View style={getHeaderStyle()}>
        <Text style={getTitleStyle()}>Your Saved Vibes</Text>
        <Button
          title={isSelectionMode ? "Cancel" : "Select"}
          onPress={() => {
            setIsSelectionMode(!isSelectionMode);
            setSelectedIdeas([]);
          }}
          variant="outline"
          size="sm"
          icon={isSelectionMode ? "close" : "checkmark-circle-outline"}
        />
      </View>

      {isSelectionMode && (
        <View style={getSelectionHeaderStyle()}>
          <Text style={getSelectionTextStyle()}>
            {selectedIdeas.length} of {savedIdeas.length} selected
          </Text>
          <Button
            title={selectedIdeas.length === savedIdeas.length ? "Deselect All" : "Select All"}
            onPress={handleSelectAll}
            variant="ghost"
            size="sm"
          />
        </View>
      )}

      <FlatList
        data={savedIdeas}
        renderItem={renderIdeaCard}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: isSelectionMode ? 80 : THEME.spacing.lg }}
      />

      {isSelectionMode && selectedIdeas.length > 0 && (
        <View style={getSelectionActionsStyle()}>
          <Button
            title={`Share (${selectedIdeas.length})`}
            onPress={handleShareSelected}
            variant="secondary"
            size="sm"
            icon="share-outline"
          />
          
          <Button
            title={`Delete (${selectedIdeas.length})`}
            onPress={handleDeleteSelected}
            variant="outline"
            size="sm"
            icon="trash-outline"
          />
        </View>
      )}
    </SafeAreaContainer>
  );
};
