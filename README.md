# Mood Log

![waving gif](./src/app/assets/wave.gif)

## About
This is a [Next.js](https://nextjs.org) website using typescript.

It's purpose is to serve as a tool for people to better track and understand their own moods.

## Features
 - [x] Registration
    - [x] Account Creation
 - [x] Authentication  
    - [x] Login
    - [x] Logout
    - [x] Password Reset
 - [x] Profile Customization
 - [x] Chatbot
    - [x] LLM Integration
    - [x] Concerning Phrase Detection
 - [x] Mood Check Ins
 - [x] Mood Calendar
 - [x] Daily Goals
    - [x] Creation
    - [x] Completion
    - [x] Streak Tracking
 - [x] Journal Entries
 - [x] Resources
    - [x] Relaxation Excersizes
    - [x] Calming Sounds
 - [x] Affirmations
    - [x] Randomly Generated
    - [ ] Save Favourites
 - [ ] Notifications
 - [x] User Manual

See the [open issues](https://isgb.otago.ac.nz/cosc345/ramsh721/Group_16/issues) for a list of known issues.

## Development
### Environment Variables
The project uses certain environment variables to configure various secrets and settings. A copy of the variables used for development is on taiga.

<table>
   <tr>
   <td>Variable</td>
   <td>Description</td>
   </tr>
   <tr>
      <td>`DATABASE_URL`</td>
      <td>used for connecting with a postgres database. has the format `postgresql://[user[:password]@][netloc][:port][/dbname][?param1=value1&...]`</td>
   </tr>
   <tr>
      <td>`SESSION_SECRET`</td>
      <td>used to generate secure user sessions. Can be securely generated via openssl:
      ```shell
      openssl rand -base64 32
      ```</td>
   </tr>
   <tr>
      <td>`GROQ_API`</td>
      <td>Used to communicate with the groq large language model</td>
   </tr>
</table>

### Running Locally
First install the required dependencies
```
npm i .
```
Then see [docker/README.md](./docker/README.md) on how to setup a local database.
Finally to run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Tests
### End To End Tests using Playwright
[playwright](https://playwright.dev/)

1. Build the webserver
```shell
npm run build
```
2. Run the tests
```shell
npx playwright test --ui
```

### Unit Tests using Jest
[jest](https://jestjs.io/)
```
npx jest
```

## Deployment
Deployed using the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).
