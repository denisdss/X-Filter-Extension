# X-Filter-Extension

Chrome extension to hide posts on X by matching the author profile location against selected countries.

## How it works
- The popup lets you select countries and add custom terms.
- The background script calls the X API (users/by/username) to read the profile location.
- If the location matches your selected countries or custom terms, the post is removed from the timeline.

## Setup
1. Load the folder as an unpacked extension in Chrome.
2. Open the extension popup.
3. Paste your X API Bearer Token.
4. Select the countries you want to hide.

## Notes
- This uses the profile location field (self-declared). It is not real-time GPS.
- The X API requires a valid Bearer Token and a plan that allows user lookup.
- Results are cached for 24 hours to reduce API calls.
