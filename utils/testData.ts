import { faker } from '@faker-js/faker';

/**
 * Test data generator using Faker.js
 * Provides consistent test data for all tests
 */

export interface UserCredentials {
  username: string;
  password: string;
}

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/**
 * Generates valid user credentials
 * @param username - Optional username (defaults to 'standard_user')
 * @param password - Optional password (defaults to 'secret_sauce')
 * @returns UserCredentials object
 */
export function getUserCredentials(
  username: string = 'standard_user',
  password: string = 'secret_sauce'
): UserCredentials {
  return {
    username,
    password,
  };
}

/**
 * Generates invalid user credentials for negative testing
 * @returns UserCredentials object with random invalid data
 */
export function getInvalidUserCredentials(): UserCredentials {
  return {
    username: faker.internet.username(),
    password: faker.internet.password(),
  };
}

/**
 * Generates checkout information using Faker
 * @returns CheckoutInfo object with random but valid data
 */
export function getCheckoutInfo(): CheckoutInfo {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode(),
  };
}

/**
 * Generates multiple checkout info entries for data-driven testing
 * @param count - Number of entries to generate
 * @returns Array of CheckoutInfo objects
 */
export function getMultipleCheckoutInfo(count: number = 3): CheckoutInfo[] {
  return Array.from({ length: count }, () => getCheckoutInfo());
}

