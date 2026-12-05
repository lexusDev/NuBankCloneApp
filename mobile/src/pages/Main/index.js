import React from 'react';

import Icon from '@expo/vector-icons/MaterialIcons';

import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolate,
  useAnimatedGestureHandler,
} from 'react-native-reanimated';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Header from '../../components/Header';
import Tabs from '../../components/Tabs';
import Menu from '../../components/Menu';

import {
  Container,
  Content,
  Card,
  CardHeader,
  CardContent,
  Title,
  Description,
  CardFooter,
  Annotation,
} from './styles';

export default function Main() {
  const insets = useSafeAreaInsets();
  const translateY = useSharedValue(0);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          translateY.value,
          [-350, 0, 380],
          [-50, 0, 380],
          { extrapolate: Extrapolate.CLAMP },
        ),
      },
    ],
  }));

  const menuStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateY.value, [0, 150], [0, 1], {
      extrapolate: Extrapolate.CLAMP,
    }),
  }));

  const tabsStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(translateY.value, [0, 380], [0, 30], {
          extrapolate: Extrapolate.CLAMP,
        }),
      },
    ],
    opacity: interpolate(translateY.value, [0, 380], [1, 0.3], {
      extrapolate: Extrapolate.CLAMP,
    }),
  }));

  const gesture = useAnimatedGestureHandler({
    onStart: (_, context) => {
      context.start = translateY.value;
    },
    onActive: (event, context) => {
      translateY.value = context.start + event.translationY;
    },
    onEnd: (event) => {
      const opened = event.translationY >= 100;
      translateY.value = withTiming(opened ? 380 : 0, { duration: 200 });
    },
  });

  return (
    <Container style={{ paddingTop: insets.top }}>
      <Header />
      <Content>
        <Menu style={menuStyle} />
        <PanGestureHandler {...gesture}>
          <Card style={cardStyle}>
            <CardHeader>
              <Icon name="attach-money" size={28} color="#666" />
              <Icon name="visibility-off" size={28} color="#666" />
            </CardHeader>
            <CardContent>
              <Title>Saldo disponivel</Title>
              <Description>R$ 97.611,65</Description>
            </CardContent>
            <CardFooter>
              <Annotation>
                Transferência de R$ 20,00 recebida de Diego Shell Fernandes hoje às 06:00h
              </Annotation>
            </CardFooter>
          </Card>
        </PanGestureHandler>
      </Content>
      <Tabs style={tabsStyle} />
    </Container>
  );
}