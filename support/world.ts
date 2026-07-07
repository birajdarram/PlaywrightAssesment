import { setWorldConstructor, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';
import { FlightsPage } from '../pages/flightsPage';
import { FlightBookingPage } from '../pages/flightBookingPage';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  flightsPage!: FlightsPage;
  bookingPage!: FlightBookingPage;
}

setWorldConstructor(CustomWorld);