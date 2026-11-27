// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { HybridObject } from 'react-native-nitro-modules';

export interface Hash extends HybridObject<{ ios: 'c++'; android: 'c++' }> {
  createHash(algorithm: string, outputLength?: number): void;
  update(data: ArrayBuffer | string): void;
  digest(encoding?: string): ArrayBuffer;
  copy(outputLength?: number): Hash;
  getSupportedHashAlgorithms(): string[];
  getOpenSSLVersion(): string;
}
