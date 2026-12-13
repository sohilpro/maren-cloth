import { provideHttpClient } from "@angular/common/http";
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from "@angular/core";
import {
  provideClientHydration,
  withEventReplay,
} from "@angular/platform-browser";
import { provideFileRouter } from "@analogjs/router";
import { withInMemoryScrolling, withViewTransitions } from "@angular/router";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFileRouter(
      withInMemoryScrolling({ scrollPositionRestoration: "enabled" }),
      withViewTransitions(),
    ),
    provideHttpClient(),
    provideClientHydration(withEventReplay()),
  ],
};
