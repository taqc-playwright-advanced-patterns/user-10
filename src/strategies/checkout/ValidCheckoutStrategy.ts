import type { CheckoutFormData } from '../../pages/CheckoutPage';
import type { CheckoutDataStrategy } from './CheckoutDataStrategy';

/**
 * Strategy: valid data for a successful checkout.
 */
export class ValidCheckoutStrategy implements CheckoutDataStrategy {
  getData(): CheckoutFormData {
    return {
      name: 'Test User',
      email: 'test.user@example.com',
    };
  }
}
