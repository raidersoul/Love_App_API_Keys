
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
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { THEME, LEGAL_CONFIG } from '../config';
import { useApp } from '../context/AppContext';
import { storageService } from '../services/storageService';
import { sharingService } from '../services/sharingService';

interface ProfileScreenProps {
  navigation: any;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { user, updateUser, clearAllData, savedIdeas } = useApp();
  const [userName, setUserName] = useState(user?.name || '');
  const [isEditing, setIsEditing] = useState(!user);
  const [storageInfo, setStorageInfo] = useState<{ keys: number; estimatedSize: string }>({ keys: 0, estimatedSize: '0 KB' });

  React.useEffect(() => {
    loadStorageInfo();
  }, []);

  const loadStorageInfo = async () => {
    const info = await storageService.getStorageSize();
    setStorageInfo(info);
  };

  const handleSaveProfile = async () => {
    if (!userName.trim()) {
      Alert.alert('Name Required', 'Please enter your name.');
      return;
    }

    try {
      if (user) {
        await updateUser({ name: userName.trim() });
      } else {
        // Create new user if none exists
        const { createUser } = useApp();
        await createUser(userName.trim());
      }
      setIsEditing(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to save profile. Please try again.');
    }
  };

  const handleShareApp = async () => {
    await sharingService.shareApp();
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your saved ideas and profile data. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All Data',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearAllData();
              Alert.alert('Success', 'All data has been cleared.');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data. Please try again.');
            }
          },
        },
      ]
    );
  };

  const getHeaderStyle = (): ViewStyle => ({
    alignItems: 'center',
    marginBottom: THEME.spacing.xl,
  });

  const getAvatarStyle = (): ViewStyle => ({
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${THEME.colors.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing.md,
    ...THEME.shadows.sm,
  });

  const getTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.heading,
    fontSize: 28,
    color: THEME.colors.text,
    textAlign: 'center',
  });

  const getSectionTitleStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 18,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.md,
  });

  const getStatItemStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: THEME.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  });

  const getStatLabelStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 14,
    color: THEME.colors.textSecondary,
  });

  const getStatValueStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodySemiBold,
    fontSize: 14,
    color: THEME.colors.text,
  });

  const getMenuItemStyle = (): ViewStyle => ({
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: THEME.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  });

  const getMenuTextStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.bodyMedium,
    fontSize: 16,
    color: THEME.colors.text,
    flex: 1,
    marginLeft: THEME.spacing.md,
  });

  return (
    <SafeAreaContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={getHeaderStyle()}>
          <View style={getAvatarStyle()}>
            <Ionicons
              name="person"
              size={40}
              color={THEME.colors.primary}
            />
          </View>
          <Text style={getTitleStyle()}>Profile & Settings</Text>
        </View>

        {/* Profile Information */}
        <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
          <Text style={getSectionTitleStyle()}>Profile Information</Text>
          
          {isEditing ? (
            <>
              <Input
                label="Name"
                placeholder="Enter your name"
                value={userName}
                onChangeText={setUserName}
                icon="person-outline"
              />
              
              <View style={{ flexDirection: 'row', gap: THEME.spacing.md }}>
                <Button
                  title="Cancel"
                  onPress={() => {
                    setIsEditing(false);
                    setUserName(user?.name || '');
                  }}
                  variant="outline"
                  size="md"
                  style={{ flex: 1 }}
                />
                <Button
                  title="Save"
                  onPress={handleSaveProfile}
                  variant="primary"
                  size="md"
                  style={{ flex: 1 }}
                />
              </View>
            </>
          ) : (
            <>
              <View style={getStatItemStyle()}>
                <Text style={getStatLabelStyle()}>Name</Text>
                <Text style={getStatValueStyle()}>{user?.name || 'Not set'}</Text>
              </View>
              
              <View style={getStatItemStyle()}>
                <Text style={getStatLabelStyle()}>Member since</Text>
                <Text style={getStatValueStyle()}>
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                </Text>
              </View>
              
              <Button
                title="Edit Profile"
                onPress={() => setIsEditing(true)}
                variant="outline"
                size="sm"
                icon="create-outline"
                style={{ marginTop: THEME.spacing.md }}
              />
            </>
          )}
        </Card>

        {/* Usage Statistics */}
        <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
          <Text style={getSectionTitleStyle()}>Usage Statistics</Text>
          
          <View style={getStatItemStyle()}>
            <Text style={getStatLabelStyle()}>Saved Ideas</Text>
            <Text style={getStatValueStyle()}>{savedIdeas.length}</Text>
          </View>
          
          <View style={getStatItemStyle()}>
            <Text style={getStatLabelStyle()}>Storage Used</Text>
            <Text style={getStatValueStyle()}>{storageInfo.estimatedSize}</Text>
          </View>
          
          <View style={getStatItemStyle()}>
            <Text style={getStatLabelStyle()}>Data Items</Text>
            <Text style={getStatValueStyle()}>{storageInfo.keys}</Text>
          </View>
        </Card>

        {/* Actions */}
        <Card padding="lg" style={{ marginBottom: THEME.spacing.lg }}>
          <Text style={getSectionTitleStyle()}>Actions</Text>
          
          <TouchableOpacity style={getMenuItemStyle()} onPress={handleShareApp}>
            <Ionicons name="share-outline" size={20} color={THEME.colors.primary} />
            <Text style={getMenuTextStyle()}>Share Vibe App</Text>
            <Ionicons name="chevron-forward" size={16} color={THEME.colors.textSecondary} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={getMenuItemStyle()} 
            onPress={() => navigation.navigate('TermsOfService')}
          >
            <Ionicons name="document-text-outline" size={20} color={THEME.colors.primary} />
            <Text style={getMenuTextStyle()}>Terms & Privacy</Text>
            <Ionicons name="chevron-forward" size={16} color={THEME.colors.textSecondary} />
          </TouchableOpacity>
          
          <TouchableOpacity style={getMenuItemStyle()} onPress={handleClearData}>
            <Ionicons name="trash-outline" size={20} color={THEME.colors.error} />
            <Text style={[getMenuTextStyle(), { color: THEME.colors.error }]}>Clear All Data</Text>
            <Ionicons name="chevron-forward" size={16} color={THEME.colors.textSecondary} />
          </TouchableOpacity>
        </Card>

        {/* App Information */}
        <Card padding="lg">
          <Text style={getSectionTitleStyle()}>About</Text>
          
          <View style={getStatItemStyle()}>
            <Text style={getStatLabelStyle()}>Version</Text>
            <Text style={getStatValueStyle()}>2.0.0</Text>
          </View>
          
          <View style={getStatItemStyle()}>
            <Text style={getStatLabelStyle()}>Support</Text>
            <Text style={getStatValueStyle()}>{LEGAL_CONFIG.SUPPORT_EMAIL}</Text>
          </View>
          
          <Text style={{
            fontFamily: THEME.fonts.body,
            fontSize: 12,
            color: THEME.colors.textSecondary,
            textAlign: 'center',
            marginTop: THEME.spacing.md,
            lineHeight: 18,
          }}>
            Vibe uses AI to create personalized date ideas. All analysis is done securely and your privacy is protected.
          </Text>
        </Card>

        <View style={{ height: THEME.spacing.xl }} />
      </ScrollView>
    </SafeAreaContainer>
  );
};

// Missing TouchableOpacity import fix
const TouchableOpacity = require('react-native').TouchableOpacity;
