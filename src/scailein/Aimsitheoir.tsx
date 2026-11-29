import { CardImage } from '../components/CardImage';
import React, { useState } from 'react';
import { AdaptiveGrid } from '../components/AdaptiveGrid';
import { Pressable, Text, View } from 'react-native';
import {
  Back,
  Button,
  colors,
  Empty,
  EventCard,
  s,
  Screen,
} from '../components/ui';
import { explanations, questions, recommend } from '../data/quiz';
import { useBook, useStack } from '../navigation/types';
import { useNow } from '../utils/date';
export function FinderScreen() {
  const navigation = useStack();
  return (
    <Screen>
      <AdaptiveGrid minimum={310}>
        <CardImage
          source={require('../iomhanna/tosu-lucht-eisteachta.png')}
          aspectRatio={1}
          radius={6}
        />
        <View style={{ gap: 16 }}>
          <Text style={s.title}>Find Your Kind of Evening</Text>
          <Text style={s.body}>
            Answer six quick questions about your mood and preferences. Discover
            one or two Eventful Moments events that suit you.
          </Text>
          <Button
            title="Find My Event"
            onPress={() => navigation.navigate('Quiz')}
          />
        </View>
      </AdaptiveGrid>
    </Screen>
  );
}
export function QuizScreen() {
  const navigation = useStack();
  const book = useBook();
  const now = useNow();
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const question = questions[step];
  const results = step === 6 ? recommend(answers, now) : [];
  return (
    <Screen motionKey={step}>
      <Back
        onPress={() => (step > 0 ? setStep(step - 1) : navigation.goBack())}
      />
      {step < 6 ? (
        <>
          <Text style={s.eyebrow}>{step + 1} of 6</Text>
          <View style={[s.row, { gap: 4 }]}>
            {questions.map((_, i) => (
              <View
                key={i}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 3,
                  backgroundColor: i <= step ? colors.accent : colors.border,
                }}
              />
            ))}
          </View>
          <Text
            style={[
              s.title,
              { fontSize: 24, lineHeight: 32, marginVertical: 12 },
            ]}
          >
            {question.title}
          </Text>
          {question.options.map((option, i) => (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ checked: answers[step] === i }}
              onPress={() =>
                setAnswers(v => {
                  const next = [...v];
                  next[step] = i;
                  return next;
                })
              }
              style={[
                s.card,
                s.between,
                {
                  minHeight: 58,
                  borderColor:
                    answers[step] === i ? colors.gold : colors.border,
                  backgroundColor:
                    answers[step] === i ? colors.raised : colors.panel,
                },
              ]}
            >
              <Text style={[s.text, { flex: 1 }]}>{option}</Text>
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: answers[step] === i ? colors.gold : colors.muted,
                  backgroundColor:
                    answers[step] === i ? colors.gold : 'transparent',
                }}
              />
            </Pressable>
          ))}
          <Button
            style={{ marginTop: 8 }}
            title={step === 5 ? 'See My Match' : 'Next'}
            disabled={answers[step] === undefined}
            onPress={() => setStep(step + 1)}
          />
        </>
      ) : (
        <>
          <Text style={s.title}>Your Evening Match</Text>
          <Text style={s.body}>
            Based on your answers, these events could be a great fit.
          </Text>
          {results.length ? (
            results.map(({ event, index }, i) => (
              <EventCard
                key={event.id}
                event={event}
                onPress={() =>
                  navigation.navigate('Event', { eventId: event.id })
                }
              >
                <Text style={s.eyebrow}>
                  {i === 0 ? 'BEST MATCH' : 'ALSO A GOOD FIT'}
                </Text>
                <Text style={s.text}>{explanations[index]}</Text>
                <View style={s.row}>
                  <Button
                    style={{ flex: 1 }}
                    title="View Event"
                    secondary
                    onPress={() =>
                      navigation.navigate('Event', { eventId: event.id })
                    }
                  />
                  <Button
                    style={{ flex: 1 }}
                    title="Reserve a Seat"
                    onPress={() => book(event.id)}
                  />
                </View>
              </EventCard>
            ))
          ) : (
            <Empty
              title="More evenings are on the way"
              body="All listed events have already started. Check back when the next program is available."
            />
          )}
          <Button
            title="Try Again"
            secondary
            onPress={() => {
              setAnswers([]);
              setStep(0);
            }}
          />
        </>
      )}
    </Screen>
  );
}
