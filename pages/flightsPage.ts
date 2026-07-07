import { Page } from 'playwright';

export class FlightsPage {
  constructor(private page: Page) {}

  async openFlightsPage(): Promise<void> {
    await this.page.goto('https://phptravels.net/flights', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle').catch(() => undefined);

    await this.page.getByRole('button', { name: 'I Understand & Continue' }).click({ timeout: 5000 }).catch(() => undefined);
  }

  async expectTripTypeSelected(expected: 'oneway' | 'roundtrip'): Promise<void> {
    const tripInput = this.page.locator('input[name="flight_type"]');
    await tripInput.waitFor({ state: 'attached' });

    const actualValue = await tripInput.inputValue();
    if (actualValue !== expected) {
      throw new Error(`Expected trip type ${expected} but found ${actualValue}`);
    }
  }

  async selectTripType(mode: 'oneway' | 'roundtrip'): Promise<void> {
    const buttonLabel = mode === 'oneway' ? 'One Way' : 'Round Trip';
    await this.page.getByRole('button', { name: buttonLabel }).click();
  }

  async expectSearchUiVisible(): Promise<void> {
    await this.page.getByRole('button', { name: 'Search Flights' }).waitFor({ state: 'visible' });
    await this.page.getByText('Departure From').first().waitFor({ state: 'visible' });
    await this.page.getByText('Arrival To').first().waitFor({ state: 'visible' });
    await this.page.getByPlaceholder('Departure Date').first().waitFor({ state: 'visible' });
  }
}
