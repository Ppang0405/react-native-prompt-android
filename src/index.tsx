import { Platform, NativeModules, Alert } from 'react-native';
import type { PromptButton, PromptOptions, PromptCallback } from './types';

// Get the legacy NativeModules (simplified approach)
const PromptAndroidLegacy = Platform.OS === 'android' ? NativeModules.PromptAndroid : null;

// Check if we're using the new architecture
const isNewArchitecture = (): boolean => {
  // For now, detect if the module exists and has new architecture features
  return !!PromptAndroidLegacy && !!(PromptAndroidLegacy as any).isNewArchitecture;
};

// Get the appropriate module based on architecture
const getPromptModule = () => {
  return PromptAndroidLegacy;
};

// Convert button format to match native expectations
const formatButtons = (callbackOrButtons?: PromptCallback | PromptButton[]) => {
  const defaultButtons: PromptButton[] = [
    { text: 'Cancel' },
    { text: 'OK', onPress: callbackOrButtons as PromptCallback }
  ];

  return typeof callbackOrButtons === 'function'
    ? defaultButtons
    : callbackOrButtons || defaultButtons;
};

// Main prompt function with architecture detection
function prompt(
  title?: string,
  message?: string,
  callbackOrButtons?: PromptCallback | PromptButton[],
  options?: PromptOptions
): void {
  // iOS uses native Alert.prompt
  if (Platform.OS === 'ios') {
    Alert.prompt(title, message, callbackOrButtons, options?.type, options?.defaultValue, options?.keyboardType);
    return;
  }

  // Android implementation
  const PromptModule = getPromptModule();

  if (!PromptModule) {
    console.warn('PromptAndroid module not found');
    return;
  }

  const buttons = formatButtons(callbackOrButtons);
  const config: PromptOptions = {
    title: title || '',
    message: message || '',
  };

  if (options) {
    config = {
      ...config,
      cancelable: options.cancelable !== false,
      type: options.type || 'default',
      style: options.style || 'default',
      defaultValue: options.defaultValue || '',
      placeholder: options.placeholder || ''
    };
  }

  // At most three buttons (neutral, negative, positive). Ignore rest.
  const validButtons = buttons.slice(0, 3);
  const buttonPositive = validButtons.pop();
  const buttonNegative = validButtons.pop();
  const buttonNeutral = validButtons.pop();

  if (buttonNeutral) {
    config.buttonNeutral = buttonNeutral.text || '';
  }
  if (buttonNegative) {
    config.buttonNegative = buttonNegative.text || '';
  }
  if (buttonPositive) {
    config.buttonPositive = buttonPositive.text || '';
  }

  const callback: (action: string, buttonKey?: number, input?: string) => void = (action, buttonKey, input) => {
    // Check constants based on architecture
    const constants = PromptAndroidLegacy;

    if (!constants) return;

    if (action !== constants.ACTION_BUTTON_CLICKED) {
      return;
    }

    if (buttonKey === constants.BUTTON_NEUTRAL && buttonNeutral) {
      buttonNeutral.onPress?.(input || '');
    } else if (buttonKey === constants.BUTTON_NEGATIVE && buttonNegative) {
      buttonNegative.onPress?.(input || '');
    } else if (buttonKey === constants.BUTTON_POSITIVE && buttonPositive) {
      buttonPositive.onPress?.(input || '');
    }
  };

  PromptModule.promptWithArgs(config, callback);
}

// Add runtime properties to the prompt function
(prompt as any).isNewArchitectureEnabled = isNewArchitecture();

(prompt as any).getConstants = () => {
  if (PromptAndroidLegacy && typeof PromptAndroidLegacy.getConstants === 'function') {
    return PromptAndroidLegacy.getConstants();
  }
  // Return default constants if the method doesn't exist
  return {
    ACTION_BUTTON_CLICKED: 'buttonClicked',
    ACTION_DISMISSED: 'dismissed',
    BUTTON_POSITIVE: -1,
    BUTTON_NEGATIVE: -2,
    BUTTON_NEUTRAL: -3
  };
};

export default prompt;

// Export types for TypeScript users
export type {
  PromptButton,
  PromptOptions,
  PromptCallback,
  PromptType,
  PromptTypeIOS,
  PromptTypeAndroid,
  PromptStyleAndroid
} from './types';

// Export constants for TypeScript users
export type { PromptConstants } from './types';