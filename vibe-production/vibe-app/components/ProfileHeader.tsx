
import React from 'react';
import {
  View,
  Text,
  Image,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from './ui/Card';
import { THEME } from '../config';
import { TwitterProfile } from '../types';

interface ProfileHeaderProps {
  profile: TwitterProfile;
  showStats?: boolean;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profile,
  showStats = true,
}) => {
  const getContainerStyle = (): ViewStyle => ({
    alignItems: 'center',
    marginBottom: THEME.spacing.lg,
  });

  const getAvatarContainerStyle = (): ViewStyle => ({
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: THEME.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: THEME.spacing.md,
    ...THEME.shadows.sm,
  });

  const getAvatarStyle = (): ViewStyle => ({
    width: 76,
    height: 76,
    borderRadius: 38,
  });

  const getNameStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 20,
    color: THEME.colors.text,
    textAlign: 'center',
    marginBottom: THEME.spacing.xs,
  });

  const getUsernameStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 16,
    color: THEME.colors.textSecondary,
    textAlign: 'center',
    marginBottom: THEME.spacing.sm,
  });

  const getBioStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 14,
    color: THEME.colors.text,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: showStats ? THEME.spacing.md : 0,
  });

  const getStatsContainerStyle = (): ViewStyle => ({
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  });

  const getStatItemStyle = (): ViewStyle => ({
    alignItems: 'center',
    flex: 1,
  });

  const getStatNumberStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.headingSemiBold,
    fontSize: 18,
    color: THEME.colors.text,
  });

  const getStatLabelStyle = (): TextStyle => ({
    fontFamily: THEME.fonts.body,
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  });

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <Card shadow="md" padding="lg">
      <View style={getContainerStyle()}>
        <View style={getAvatarContainerStyle()}>
          {profile.images.profile_pic_url ? (
            <Image
              source={{ uri: profile.images.profile_pic_url }}
              style={getAvatarStyle()}
              resizeMode="cover"
            />
          ) : (
            <Ionicons
              name="person-outline"
              size={40}
              color={THEME.colors.textSecondary}
            />
          )}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={getNameStyle()}>{profile.name || profile.username}</Text>
          {profile.verified && (
            <Ionicons
              name="checkmark-circle"
              size={16}
              color={THEME.colors.primary}
              style={{ marginLeft: 4 }}
            />
          )}
        </View>

        <Text style={getUsernameStyle()}>@{profile.username}</Text>

        {profile.bio && (
          <Text style={getBioStyle()}>{profile.bio}</Text>
        )}

        {showStats && (
          <View style={getStatsContainerStyle()}>
            <View style={getStatItemStyle()}>
              <Text style={getStatNumberStyle()}>
                {formatNumber(profile.counts.followers)}
              </Text>
              <Text style={getStatLabelStyle()}>Followers</Text>
            </View>

            <View style={getStatItemStyle()}>
              <Text style={getStatNumberStyle()}>
                {formatNumber(profile.counts.following)}
              </Text>
              <Text style={getStatLabelStyle()}>Following</Text>
            </View>

            <View style={getStatItemStyle()}>
              <Text style={getStatNumberStyle()}>
                {formatNumber(profile.counts.tweets)}
              </Text>
              <Text style={getStatLabelStyle()}>Tweets</Text>
            </View>

            <View style={getStatItemStyle()}>
              <Text style={getStatNumberStyle()}>
                {formatNumber(profile.counts.likes)}
              </Text>
              <Text style={getStatLabelStyle()}>Likes</Text>
            </View>
          </View>
        )}
      </View>
    </Card>
  );
};
