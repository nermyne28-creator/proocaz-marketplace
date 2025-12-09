import { cn, formatPrice, formatDate, generateId } from './utils';

describe('Utils', () => {
  describe('cn', () => {
    it('should merge class names correctly', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2');
    });

    it('should handle conditional classes', () => {
      expect(cn('class1', true && 'class2', false && 'class3')).toBe('class1 class2');
    });

    it('should merge tailwind classes correctly', () => {
      expect(cn('p-4', 'p-2')).toBe('p-2');
    });
  });

  describe('formatPrice', () => {
    it('should format number as EUR currency', () => {
      // The output might depend on the locale environment, but generally for fr-FR:
      // Note: spaces in currency formatting can be non-breaking spaces.
      const price = 1234.56;
      const formatted = formatPrice(price);
      expect(formatted).toMatch(/1\s?234,56\s?€/);
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2023-01-01');
      const formatted = formatDate(date);
      expect(formatted).toBe('1 janvier 2023');
    });
  });

  describe('generateId', () => {
    it('should generate a string', () => {
      expect(typeof generateId()).toBe('string');
    });

    it('should generate unique ids', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });
  });
});
