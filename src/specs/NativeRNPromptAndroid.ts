import type { TurboModule } from 'react-native/Libraries/TurboModule/RCTExport';
import { TurboModuleRegistry } from 'react-native';

export interface PromptOptions {
  title?: string;
  message?: string;
  buttonPositive?: string;
  buttonNegative?: string;
  buttonNeutral?: string;
  items?: string[];
  cancelable?: boolean;
  type?: 'default' | 'plain-text' | 'secure-text' | 'numeric' | 'email-address' | 'phone-pad';
  style?: 'default' | 'shimo';
  defaultValue?: string;
  placeholder?: string;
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

export interface Spec extends TurboModule {
  promptWithArgs(options: PromptOptions, callback: PromptCallback): void;
  getConstants(): PromptConstants;
}

export default TurboModuleRegistry.get<Spec>('PromptAndroid') as Spec | null;