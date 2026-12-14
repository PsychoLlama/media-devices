/* istanbul ignore file */
import EventEmitter from 'events';
import type { Mock } from 'vitest';

export class MockMediaDeviceInfo implements MediaDeviceInfo {
  deviceId = 'mock-device-id';
  groupId = 'mock-group-id';
  kind = 'audioinput' as const;
  label = '';
  toJSON(): this {
    return this;
  }
}

// TODO: Use `EventTarget` instead of `EventEmitter`.
export class MockMediaDevices extends EventEmitter implements MediaDevices {
  // --- incomplete stubs ---
  dispatchEvent: Mock = vi.fn();
  ondevicechange = null;
  getUserMedia: Mock = vi.fn();
  getDisplayMedia: Mock = vi.fn();
  getSupportedConstraints: Mock = vi.fn();

  // --- complete stubs ---
  enumerateDevices: Mock = vi.fn().mockResolvedValue([]);

  addEventListener(...args: Parameters<EventEmitter['addListener']>): this {
    return super.addListener(...args);
  }

  removeEventListener(
    ...args: Parameters<EventEmitter['removeListener']>
  ): this {
    return super.removeListener(...args);
  }
}

export class MockMediaStream {}
