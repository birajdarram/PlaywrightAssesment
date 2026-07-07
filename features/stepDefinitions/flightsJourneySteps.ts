import { Given, Then, When } from '@cucumber/cucumber';
import { FlightsPage } from '../../pages/flightsPage';
import { CustomWorld } from '../../support/world';

Given('the user opens the flights page', async function (this: CustomWorld) {
  this.flightsPage = new FlightsPage(this.page);
  await this.flightsPage.openFlightsPage();
});

Then('the one-way trip option should be selected by default', async function (this: CustomWorld) {
  await this.flightsPage.expectTripTypeSelected('oneway');
});

When('the user selects the round trip option', async function (this: CustomWorld) {
  await this.flightsPage.selectTripType('roundtrip');
});

Then('the trip type should change to round trip', async function (this: CustomWorld) {
  await this.flightsPage.expectTripTypeSelected('roundtrip');
});
