// ============================================
// src/components/DataTable.test.ts
// ============================================
import {describe, it, expect, beforeEach, vi} from 'vitest';
import {DataTable} from './DataTable';
import type {DataTableConfig} from './types';

describe('DataTable', () => {
  let container: HTMLElement;
  let config: DataTableConfig;

  beforeEach(() => {
    // Setup DOM
    container = document.createElement('div');
    container.id = 'test-container';
    document.body.appendChild(container);

    config = {
      dataTableContainerSelector: '#test-container',
      debug: false,
    };
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it('should render table correctly', () => {
    const dataTable = new DataTable(config);
    
    expect(container.querySelector('div')).toBeTruthy();
  });

  it('should render debug info when debug is true', () => {
    config.debug = true;
    const dataTable = new DataTable(config);
    
    const debugElement = container.querySelector('.test');
    expect(debugElement).toBeTruthy();
    expect(debugElement?.textContent).toContain('renderDebug');
  });

  it('should log error when container not found', () => {
    const consoleSpy = vi.spyOn(console, 'error');
    
    const badConfig = {
      dataTableContainerSelector: '#non-existent',
      debug: false,
    };
    
    new DataTable(badConfig);
    
    expect(consoleSpy).toHaveBeenCalledWith('cannot find dataTableContainer');
  });
});

// ============================================
// src/utils/helpers.test.ts
// ============================================
import {describe, it, expect} from 'vitest';

describe('Helper Functions', () => {
  describe('formatCurrency', () => {
    it('should format number as currency', () => {
      const result = formatCurrency(1234.56);
      expect(result).toBe('$1,234.56');
    });

    it('should handle negative numbers', () => {
      const result = formatCurrency(-50);
      expect(result).toBe('-$50.00');
    });

    it('should handle zero', () => {
      const result = formatCurrency(0);
      expect(result).toBe('$0.00');
    });
  });
});

// ============================================
// src/services/api.test.ts - Testing Async
// ============================================
import {describe, it, expect, vi, beforeEach} from 'vitest';
import {ApiService} from './api';

describe('ApiService', () => {
  let apiService: ApiService;

  beforeEach(() => {
    apiService = new ApiService();
    // Mock fetch
    global.fetch = vi.fn();
  });

  it('should fetch data successfully', async () => {
    const mockData = {id: 1, name: 'Test'};
    
    (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const result = await apiService.getData();
    
    expect(result).toEqual(mockData);
    expect(global.fetch).toHaveBeenCalledWith('/api/data');
  });

  it('should handle fetch errors', async () => {
    (global.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error('Network error')
    );

    await expect(apiService.getData()).rejects.toThrow('Network error');
  });

  it('should retry on failure', async () => {
    const mockData = {id: 1, name: 'Test'};
    
    (global.fetch as ReturnType<typeof vi.fn>)
      .mockRejectedValueOnce(new Error('Fail 1'))
      .mockRejectedValueOnce(new Error('Fail 2'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

    const result = await apiService.getDataWithRetry(3);
    
    expect(result).toEqual(mockData);
    expect(global.fetch).toHaveBeenCalledTimes(3);
  });
});

// ============================================
// src/utils/validation.test.ts - Property Testing
// ============================================
import {describe, it, expect} from 'vitest';
import {isValidEmail} from './validation';

describe('Email Validation', () => {
  it.each([
    ['test@example.com', true],
    ['user+tag@domain.co.uk', true],
    ['invalid', false],
    ['@example.com', false],
    ['test@', false],
    ['', false],
  ])('isValidEmail("%s") should return %s', (email, expected) => {
    expect(isValidEmail(email)).toBe(expected);
  });
});