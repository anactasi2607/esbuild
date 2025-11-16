export function summ(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

function unusedFunction(): string {
  return "unusedFunction";
}

export function heavyOperation(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Heavy operation completed");
    }, 1000);
  });
}
