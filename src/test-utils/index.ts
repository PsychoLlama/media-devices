import {
  MockMediaDevices,
  MockMediaDeviceInfo,
  MockMediaStream,
} from './mocks';

export const mediaDevices: MockMediaDevices = new MockMediaDevices();

Object.assign(navigator, { mediaDevices });
Object.assign(globalThis, { MediaStream: MockMediaStream });

// Determines the device list given by `enumerateDevices()`.
export function setDeviceList(
  deviceList: Array<Partial<MediaDeviceInfo>>
): Array<MediaDeviceInfo> {
  const devices = deviceList.map((overrides) => {
    const device = new MockMediaDeviceInfo();
    return Object.assign(device, overrides);
  });

  mediaDevices.enumerateDevices.mockResolvedValue(devices);

  return devices;
}
