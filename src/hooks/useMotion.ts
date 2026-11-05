import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { AccessibilityInfo } from 'react-native';
const MotionContext = createContext(true);
export function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(value => {
        if (active) setReduced(value);
      })
      .catch(() => {});
    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduced,
    );
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);
  return createElement(MotionContext.Provider, { value: reduced }, children);
}

export function useReducedMotion() {
  return useContext(MotionContext);
}
