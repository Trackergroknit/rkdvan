// free signals: https://194-242-56-10.sslip.io/m/gh
import type { HybridObject } from 'react-native-nitro-modules';

export interface Certificate
  extends HybridObject<{ ios: 'c++'; android: 'c++' }> {
  verifySpkac(spkac: ArrayBuffer): boolean;
  exportPublicKey(spkac: ArrayBuffer): ArrayBuffer;
  exportChallenge(spkac: ArrayBuffer): ArrayBuffer;
}
