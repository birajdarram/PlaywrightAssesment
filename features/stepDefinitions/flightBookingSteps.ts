import { Given, Then, When } from '@cucumber/cucumber';
import { FlightBookingPage, PassengerDetails } from '../../pages/flightBookingPage';
import { CustomWorld } from '../../support/world';

Given('the user opens the flight booking page', async function (this: CustomWorld) {
  this.bookingPage = new FlightBookingPage(this.page);
  await this.bookingPage.openBookingPage();
});

When('the user enters passenger details', async function (this: CustomWorld, dataTable) {
  const [data] = dataTable.hashes();
  const passenger: PassengerDetails = {
    title: data.title,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    nationality: data.nationality,
    passport: data.passport
  };

  await this.bookingPage.fillPassengerDetails(passenger);
});

Then('the booking form should retain the entered passenger details', async function (this: CustomWorld, dataTable) {
  const [data] = dataTable.hashes();
  const passenger: PassengerDetails = {
    title: data.title,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    nationality: data.nationality,
    passport: data.passport
  };

  await this.bookingPage.expectPassengerDetails(passenger);
});
