// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { HybridObject } from 'react-native-nitro-modules';

export interface Hmac extends HybridObject<{ ios: 'c++'; android: 'c++' }> {
  createHmac(algorithm: string, key: ArrayBuffer): void;
  update(data: ArrayBuffer | string): void;
  digest(): ArrayBuffer;
}
