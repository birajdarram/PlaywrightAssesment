import { expect } from '@playwright/test';
import { Page } from 'playwright';

export interface PassengerDetails {
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality: string;
  passport: string;
}

export class FlightBookingPage {
  constructor(private page: Page) {}

  async openBookingPage(url = 'https://phptravels.net/flights/booking/dfb18f2cc4bed4ff'): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle').catch(() => undefined);
    await this.page.getByRole('textbox', { name: 'Enter First Name' }).first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async fillPassengerDetails(details: PassengerDetails): Promise<void> {
    await this.page.getByRole('combobox').first().selectOption(details.title);
    await this.page.getByRole('textbox', { name: 'Enter First Name' }).fill(details.firstName);
    await this.page.getByRole('textbox', { name: 'Enter Last Name' }).fill(details.lastName);
    await this.page.getByRole('textbox', { name: 'Enter Email' }).fill(details.email);
    await this.page.getByRole('textbox', { name: 'Enter Phone Number' }).fill(details.phone);
    await this.page.getByRole('combobox').nth(3).selectOption(details.nationality);
    await this.page.getByRole('textbox', { name: '- 15 Numbers' }).fill(details.passport);
  }

  async expectPassengerDetails(details: PassengerDetails): Promise<void> {
    await expect(this.page.getByRole('textbox', { name: 'Enter First Name' })).toHaveValue(details.firstName);
    await expect(this.page.getByRole('textbox', { name: 'Enter Last Name' })).toHaveValue(details.lastName);
    await expect(this.page.getByRole('textbox', { name: 'Enter Email' })).toHaveValue(details.email);
    await expect(this.page.getByRole('textbox', { name: '- 15 Numbers' })).toHaveValue(details.passport);
  }
}
