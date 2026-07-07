import { Then } from '@cucumber/cucumber';
import { CustomWorld } from '../../support/world';

Then('the departure and arrival selectors should be visible', async function (this: CustomWorld) {
  await this.flightsPage.expectSearchUiVisible();
});

Then('the departure date field should be visible', async function (this: CustomWorld) {
  await this.flightsPage.expectSearchUiVisible();
});

Then('the search flights button should be visible', async function (this: CustomWorld) {
  await this.flightsPage.expectSearchUiVisible();
});
