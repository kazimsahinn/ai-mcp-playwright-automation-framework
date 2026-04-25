import { faker } from '@faker-js/faker';

export const testData = {
  validUser: {
    email: 'testuser@test.com',
    password: 'Test@1234',
  },
  invalidUser: {
    email: 'invalid@test.com',
    password: 'wrongpassword',
  },
  searchTerms: {
    tops: 'Top',
    jeans: 'Jeans',
    dress: 'Dress',
  },
  newUser: {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: 'Test@1234',
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    country: 'Canada',
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: '12345',
    mobile: '5551234567',
  },
};