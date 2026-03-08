
# Complete website mockup

This is a code bundle for Complete website mockup. The original project is available at https://www.figma.com/design/vzXCnNa7ycIsMyONLkgco5/Complete-website-mockup.

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

## Google Form to Sheet setup

The website form submits to Google Forms, and Google Forms writes rows to your linked Google Sheet.

1. In your Google Form settings, disable any option that forces responders to sign in.
2. Keep your form linked to your target Google Sheet (Responses tab in Google Forms).
3. Create `.env` in the project root (copy from `.env.example`).
4. Add the three Google Form field entry IDs:
- `VITE_GOOGLE_FORM_NAME_ENTRY_ID`
- `VITE_GOOGLE_FORM_EMAIL_ENTRY_ID`
- `VITE_GOOGLE_FORM_PHONE_ENTRY_ID`

To get entry IDs quickly:
1. Open Google Form and click `Get pre-filled link`.
2. Fill sample values and copy the generated URL.
3. Extract the numbers from query keys like `entry.123456789=...` and put those numbers in `.env`.

After editing `.env`, restart `npm run dev`.
  