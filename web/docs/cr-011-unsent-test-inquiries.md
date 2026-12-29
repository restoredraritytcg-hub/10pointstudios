# CR-011 test inquiries

**Status: NOT SENT.**

These three inquiries were prepared and were not submitted. Do not POST them, do not use the live forms, and do not complete any FormSubmit confirmation email until Scott says to send each one. Each real submit delivers email to the studio inbox and to the CC address baked into the form.

Success path, from the form code:

1. The browser `POST`s JSON to `https://formsubmit.co/ajax/fc080f1d22f5a74075e4c10df3e30d30` with `Content-Type: application/json` and `Accept: application/json`.
2. The page treats the submit as accepted only when the response is OK and the JSON has `success` equal to the string `"true"`, or the message mentions form activation.
3. Only then does the browser go to `/thanks/` with `window.location.assign("/thanks/")`. That full page load is the lead count for CR-010.
4. Any other result stays on the form and offers a mailto link. It does not open `/thanks/`.
5. Choosing “A free Website Check” on the homepage form does not send that form. It opens `/website-check/#free-check-form`.
6. The Website Check and True North forms do not send until the authorization box is checked.
7. `_captcha` is `"true"`. A later send may ask the inbox to confirm before mail is delivered. Do not complete that confirmation as part of this draft.

The CC value below is the existing public default in `web/lib/site.ts`. It is not a new secret.

## 1. Homepage contact form

Not sent.

```json
{
  "name": "TEST CR-011 homepage",
  "email": "test-cr011-homepage@example.com",
  "need": "A website",
  "message": "TEST inquiry for CR-011. Not a real project. Do not treat this as a lead.",
  "_subject": "Project inquiry — 10Point Studios",
  "_template": "table",
  "_captcha": "true",
  "_honey": "",
  "_cc": "restoredraritytcg@gmail.com",
  "_replyto": "test-cr011-homepage@example.com",
  "utm_source": "cr-011-test",
  "utm_medium": "test",
  "utm_campaign": "lead-delivery",
  "referrer": "",
  "landing_page": "https://10pointstudios.com/?utm_source=cr-011-test&utm_medium=test&utm_campaign=lead-delivery"
}
```

Later, only if Scott asks for the send: open `/?utm_source=cr-011-test&utm_medium=test&utm_campaign=lead-delivery`, choose “A website”, fill the TEST name, example.com email, and TEST message, and submit. Expect `/thanks/` only after FormSubmit accepts it.

## 2. Free Website Check form

Not sent.

```json
{
  "Name": "TEST CR-011 website check",
  "Email": "test-cr011-website-check@example.com",
  "Website URL": "https://example.com",
  "Business type": "TEST",
  "Who is the site for?": "TEST audience. Not a real request.",
  "What's your biggest goal for the site?": "TEST goal for CR-011. Not a real request.",
  "Market or service area": "",
  "Competitor URLs": "",
  "What customers struggle with": "",
  "Who it’s not for": "",
  "Current traffic or leads": "",
  "Reviews link": "",
  "Authorization": "I own this website, or I am authorized by its owner to request this check.",
  "Confirmed": "yes",
  "_subject": "Free Website Check request — 10Point Studios",
  "_template": "table",
  "_captcha": "true",
  "_honey": "",
  "_cc": "restoredraritytcg@gmail.com",
  "_replyto": "test-cr011-website-check@example.com",
  "utm_source": "cr-011-test",
  "utm_medium": "test",
  "utm_campaign": "lead-delivery",
  "referrer": "",
  "landing_page": "https://10pointstudios.com/website-check/?utm_source=cr-011-test&utm_medium=test&utm_campaign=lead-delivery"
}
```

Later, only if Scott asks for the send: open the Website Check form with those query tags, check the authorization box, submit the TEST values, and expect `/thanks/` only after acceptance.

## 3. True North order form

Not sent.

```json
{
  "Name": "TEST CR-011 true north",
  "Email": "test-cr011-true-north@example.com",
  "Website URL": "https://example.com",
  "Market or service area": "",
  "2 or 3 competitor URLs": "",
  "What customers struggle with": "",
  "Who it’s not for": "",
  "Current traffic or leads": "",
  "Reviews link": "",
  "Authorization": "By ordering the True North Audit, I confirm that I own the website listed, or I am authorized by its owner to approve this review. I authorize 10Point Studios to look only at what that website already shows to any visitor, including its SSL certificate, security headers, and any platform or version information the site already makes public. This is not a penetration test, vulnerability scan, or login or form testing, and it is not a review of the competitor sites we compare. Findings are a point-in-time look at those public basics. They are not a guarantee that the website is secure. Ordinary page requests may appear in the site's logs, analytics, or firewall.",
  "Confirmed": "yes",
  "_subject": "True North Audit order — 10Point Studios",
  "_template": "table",
  "_captcha": "true",
  "_honey": "",
  "_cc": "restoredraritytcg@gmail.com",
  "_replyto": "test-cr011-true-north@example.com",
  "utm_source": "cr-011-test",
  "utm_medium": "test",
  "utm_campaign": "lead-delivery",
  "referrer": "",
  "landing_page": "https://10pointstudios.com/website-check/?utm_source=cr-011-test&utm_medium=test&utm_campaign=lead-delivery#true-north-order"
}
```

Later, only if Scott asks for the send: use the True North form, check the authorization box, submit the TEST values, and expect `/thanks/` only after acceptance.

Do not run a curl against `formsubmit.co` from this draft.
