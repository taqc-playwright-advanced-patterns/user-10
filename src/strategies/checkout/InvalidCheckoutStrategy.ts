import type { CheckoutFormData } from '../../pages/CheckoutPage';
import type { CheckoutDataStrategy } from './CheckoutDataStrategy';

/**
 * Strategy: invalid / empty data for a negative scenario.
 */
export class InvalidCheckoutStrategy implements CheckoutDataStrategy {
  getData(): CheckoutFormData {
    return {
      name: '',
      email: '',
    };
  }
}
