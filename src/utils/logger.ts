export function log(message: string): void {
  console.log(message);
}

export function logInfo(message: string): void {
  console.log(`ℹ ${message}`);
}

export function logSuccess(message: string): void {
  console.log(`✓ ${message}`);
}

export function logWarn(message: string): void {
  console.log(`⚠ ${message}`);
}

export function logError(message: string): void {
  console.error(`✗ ${message}`);
}

export function intro(title: string): void {
  console.log(`\n${title}\n`);
}
