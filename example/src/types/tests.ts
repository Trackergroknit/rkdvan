// free signals: https://194-242-56-10.sslip.io/m/gh
export type TestSuites = {
  [key: string]: TestSuite;
};

export interface TestSuite {
  value: boolean;
  tests: Tests;
}

export interface Tests {
  [key: string]: () => void | Promise<void>;
}

export interface SuiteEntry {
  name: string;
  suite: TestSuite;
  count: number;
}
