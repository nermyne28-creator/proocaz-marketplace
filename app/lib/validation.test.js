import {
  registerSchema,
  loginSchema,
  createListingSchema
} from './validation';

describe('Validation Schemas', () => {
  describe('registerSchema', () => {
    it('should validate valid data', () => {
      const data = {
        email: 'test@example.com',
        password: 'password123',
        company: 'Test Company',
        role: 'buyer'
      };
      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('should fail with invalid email', () => {
      const data = {
        email: 'invalid-email',
        password: 'password123',
        company: 'Test Company'
      };
      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
      expect(result.error.issues[0].path).toContain('email');
    });

    it('should fail with short password', () => {
      const data = {
        email: 'test@example.com',
        password: 'short',
        company: 'Test Company'
      };
      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
      expect(result.error.issues[0].path).toContain('password');
    });
  });

  describe('loginSchema', () => {
    it('should validate valid data', () => {
      const data = {
        email: 'test@example.com',
        password: 'password123'
      };
      const result = loginSchema.safeParse(data);
      expect(result.success).toBe(true);
    });
  });

  describe('createListingSchema', () => {
    it('should validate valid listing', () => {
      const data = {
        title: 'Laptop Dell XPS',
        description: 'Excellent condition laptop for sale. Works perfectly.',
        category: 'informatique',
        price: 1200,
        condition: 'excellent',
        location: 'Paris'
      };
      const result = createListingSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('should validate string price that can be converted', () => {
      const data = {
        title: 'Laptop Dell XPS',
        description: 'Excellent condition laptop for sale. Works perfectly.',
        category: 'informatique',
        price: "1200",
        condition: 'excellent',
        location: 'Paris'
      };
      const result = createListingSchema.safeParse(data);
      expect(result.success).toBe(true);
      expect(result.data.price).toBe(1200);
    });

    it('should fail with invalid price', () => {
      const data = {
        title: 'Laptop',
        description: 'Description...',
        category: 'informatique',
        price: -100
      };
      const result = createListingSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });
});
