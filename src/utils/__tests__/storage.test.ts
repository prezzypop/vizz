import { saveData, getData, removeData, clearAllData } from '../storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

jest.mock('@react-native-async-storage/async-storage');

describe('storage utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('saveData', () => {
    it('should save data with prefixed key', async () => {
      const key = 'testKey';
      const value = { test: 'data' };

      await saveData(key, value);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith('@app_testKey', JSON.stringify(value));
    });
  });

  describe('getData', () => {
    it('should retrieve data with prefixed key', async () => {
      const key = 'testKey';
      const value = { test: 'data' };

      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(value));

      const result = await getData(key);

      expect(AsyncStorage.getItem).toHaveBeenCalledWith('@app_testKey');
      expect(result).toEqual(value);
    });

    it('should return default value if key not found', async () => {
      const key = 'testKey';
      const defaultValue = { default: 'value' };

      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const result = await getData(key, defaultValue);

      expect(result).toEqual(defaultValue);
    });
  });

  describe('removeData', () => {
    it('should remove data with prefixed key', async () => {
      const key = 'testKey';

      await removeData(key);

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith('@app_testKey');
    });
  });

  describe('clearAllData', () => {
    it('should clear all app data', async () => {
      const mockKeys = ['@app_key1', '@app_key2', 'other_key'];

      (AsyncStorage.getAllKeys as jest.Mock).mockResolvedValue(mockKeys);

      await clearAllData();

      expect(AsyncStorage.multiRemove).toHaveBeenCalledWith(['@app_key1', '@app_key2']);
    });
  });
});
