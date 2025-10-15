// Type definitions for react-native-prompt-android 1.1.0
// Project: https://github.com/shimohq/react-native-prompt-android
// Definitions by: Krystof Celba <https://github.com/krystofcelba>
// TypeScript Version: 4.5+
// React Native New Architecture Support

import { TurboModule } from 'react-native/Libraries/TurboModule/RCTExport';

type PromptButton = {
  text?: string;
  onPress?: (message: string) => void;

  /** @platform ios */
  style?: 'default' | 'cancel' | 'destructive';
};

type PromptType = 'default' | 'plain-text' | 'secure-text';
type PromptTypeIOS = 'login-password';
type PromptTypeAndroid = 'numeric' | 'email-address' | 'phone-pad';

type PromptStyleAndroid = 'default' | 'shimo';

export interface PromptOptions {
  /**
   * * Cross platform:
   *
   * - `'default'`
   * - `'plain-text'`
   * - `'secure-text'`
   *
   * * iOS only:
   *
   * - `'login-password'`
   *
   * * Android only:
   *
   * - `'numeric'`
   * - `'email-address'`
   * - `'phone-pad'`
   */
  type?: PromptType | PromptTypeIOS | PromptTypeAndroid;

  defaultValue?: string;

  /** @platform android */
  placeholder?: string;

  /** @platform android */
  cancelable?: boolean;

  /** @platform android */
  style?: PromptStyleAndroid;
}

export interface PromptConstants {
  ACTION_BUTTON_CLICKED: string;
  ACTION_DISMISSED: string;
  BUTTON_POSITIVE: number;
  BUTTON_NEGATIVE: number;
  BUTTON_NEUTRAL: number;
}

export type PromptCallback = (
  action: string,
  buttonKey?: number,
  input?: string
) => void;

// TurboModule interface for React Native New Architecture
export interface Spec extends TurboModule {
  promptWithArgs(options: PromptOptions, callback: PromptCallback): void;
  getConstants(): PromptConstants;
}

declare function prompt(
  title?: string,
  message?: string,
  callbackOrButtons?: ((value: string) => void) | Array<PromptButton>,
  options?: PromptOptions,
): void;

declare namespace prompt {
  // Export new architecture utilities
  export const isNewArchitectureEnabled: boolean;
  export const getConstants: () => PromptConstants;
}

export default prompt;

// Re-export types for convenience
export { PromptButton, PromptType, PromptTypeIOS, PromptTypeAndroid, PromptStyleAndroid, PromptConstants, PromptCallback };
