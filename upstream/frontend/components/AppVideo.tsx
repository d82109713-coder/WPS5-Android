import { useEffect } from 'react';
import { ViewStyle } from 'react-native';

export const ResizeMode = {
  CONTAIN: 'contain',
  COVER: 'cover',
  STRETCH: 'fill',
} as const;

interface AppVideoProps {
  source: any;
  style?: ViewStyle | any;
  resizeMode?: (typeof ResizeMode)[keyof typeof ResizeMode];
  shouldPlay?: boolean;
  isLooping?: boolean;
  isMuted?: boolean;
  useNativeControls?: boolean;
  onError?: (error: any) => void;
  /**
   * Se llama cuando el video termina de reproducirse naturalmente. No se
   * dispara si isLooping es true, porque el player nunca "termina": vuelve
   * al inicio y sigue reproduciendo.
   */
  onEnd?: () => void;
}

/** Compatibility surface for the former expo-av Video component. */
export function Video({
  source,
  style,
  resizeMode = ResizeMode.CONTAIN,
  shouldPlay = false,
  isLooping = false,
  isMuted = false,
  useNativeControls = false,
  onError,
  onEnd,
}: AppVideoProps) {
  // Load the native media module only when a video is actually rendered. The Android launcher startup uses a static intro image and should not initialize the media player just by importing the root layout.
  const { useVideoPlayer, VideoView } = require('expo-video') as typeof import('expo-video');
  const player = useVideoPlayer(source, (instance) => {
    instance.loop = isLooping;
    instance.muted = isMuted;
    if (shouldPlay) instance.play();
  });

  useEffect(() => {
    player.loop = isLooping;
    player.muted = isMuted;
    if (shouldPlay) player.play();
    else player.pause();
  }, [isLooping, isMuted, player, shouldPlay]);

  useEffect(() => {
    if (!onError) return;
    const subscription = player.addListener('statusChange', (payload) => {
      if (payload.status === 'error') {
        onError(payload.error);
      }
    });
    return () => {
      subscription.remove();
    };
  }, [player, onError]);

  useEffect(() => {
    if (!onEnd) return;
    // expo-video emite 'playToEnd' cuando el player llega al final de la
    // fuente actual (no aplica con loop=true, ahí nunca "termina").
    const subscription = player.addListener('playToEnd', () => {
      onEnd();
    });
    return () => {
      subscription.remove();
    };
  }, [player, onEnd]);

  return <VideoView player={player} style={style} contentFit={resizeMode} nativeControls={useNativeControls} />;
}