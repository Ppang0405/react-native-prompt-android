export type PromptButton = {
  text?: string;
  onPress?: (message: string) => void;

  /** @platform ios */
  style?: 'default' | 'cancel' | 'destructive';
};

export type PromptType = 'default' | 'plain-text' | 'secure-text';
export type PromptTypeIOS = 'login-password';
export type PromptTypeAndroid = 'numeric' | 'email-address' | 'phone-pad';

export type PromptStyleAndroid = 'default' | 'shimo';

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

export type PromptCallback = (value: string) => void;

export interface PromptConstants {
  ACTION_BUTTON_CLICKED: string;
  ACTION_DISMISSED: string;
  BUTTON_POSITIVE: number;
  BUTTON_NEGATIVE: number;
  BUTTON_NEUTRAL: number;
}