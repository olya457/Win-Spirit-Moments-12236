import { CardImage } from './CardImage';
import React, { useState } from 'react';
import { Alert, Linking, Text, View } from 'react-native';
import { resources, Resource } from '../data/resources';
import { AdaptiveGrid } from './AdaptiveGrid';
import { Button, s } from './ui';
function ResourceCard({ resource }: { resource: Resource }) {
  const [opening, setOpening] = useState(false);
  const open = async () => {
    if (opening) return;
    setOpening(true);
    try {
      await Linking.openURL(resource.url);
    } catch {
      Alert.alert(
        'Could not open this resource',
        'Please check your browser and internet connection, then try again.',
      );
    } finally {
      setOpening(false);
    }
  };
  return (
    <View style={[s.card, { flexGrow: 1 }]}>
      <CardImage source={resource.image} aspectRatio={2} radius={6} />
      <Text style={s.eyebrow}>
        {resource.format === 'video' ? 'WATCH' : 'READ'} · ENGLISH
      </Text>
      <Text style={s.subtitle}>{resource.title}</Text>
      <Text style={s.muted}>{resource.publisher}</Text>
      <Text style={[s.body, { flex: 1 }]}>{resource.description}</Text>
      <Button
        title={
          opening
            ? 'Opening…'
            : resource.format === 'video'
            ? 'Watch Video ↗'
            : 'Read Article ↗'
        }
        onPress={open}
        disabled={opening}
        secondary
      />
    </View>
  );
}
export function ResourceSection({ eventId }: { eventId?: string }) {
  const entries = eventId
    ? resources.filter(item => item.eventIds.includes(eventId))
    : resources;
  if (!entries.length) return null;
  return (
    <View style={{ gap: 16, marginTop: 8 }}>
      <Text style={s.subtitle}>Before Your Evening</Text>
      <Text style={s.muted}>
        English-language articles and videos from the world of music, art and
        storytelling. Links open in your browser.
      </Text>
      <AdaptiveGrid maximum={3}>
        {entries.map(resource => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </AdaptiveGrid>
    </View>
  );
}
