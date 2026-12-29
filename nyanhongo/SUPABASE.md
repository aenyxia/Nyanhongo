# Setting up login with Supabase

The app opens on a landing page and its lessons are only shown after login, so steps 1 to 4 are required.

## 1. Create a project

1. Go to https://supabase.com and sign up (the free plan is enough).
2. Click **New project**. Give it a name such as `nyanhongo`, set a database password (keep it private; the app never needs it) and pick the region nearest you.
3. Wait until the project is ready.

## 2. Copy the two values

| Value | Where to find it | Looks like |
|---|---|---|
| Project URL | **Connect** button at the top of the project | `https://abcdefgh.supabase.co` |
| Publishable key | **Project Settings → API Keys** (also under Connect) | `sb_publishable_...` |

Older projects call the public key `anon`; that one works too.

**Do not use the secret key (`sb_secret_...`) or the `service_role` key.** Anyone can read the files of a web page, and those keys give full access to your project.

## 3. Paste them into `js/config.js`

```js
supabaseUrl: 'https://abcdefgh.supabase.co',
supabaseKey: 'sb_publishable_...'
```

The publishable key is meant to be public, so committing this file is fine.

## 4. Email settings

In the dashboard, check **Authentication → Sign In / Providers → Email**: email sign-in should be on.

**While testing:** turn **Confirm email** off there. New accounts can then log in straight away.

Supabase's built-in email service only delivers to members of your Supabase organisation, and only about 2 emails an hour. So with Confirm email on, other people will not receive the confirmation link.

**Before real users:** set up your own mail server (custom SMTP, under Authentication), turn Confirm email back on, and set **Authentication → URL Configuration → Site URL** to the address where the app is hosted.

## 5. Try it

Open `index.html`, choose **Register** on the landing page, enter your email and a password of at least 8 characters, then log in. The new user appears in the dashboard under **Authentication → Users**.

## What login does not do yet

Study progress is still saved only in the browser. It does not follow you to another device, and two people using the same browser share it. Syncing would need a database table with row level security.
