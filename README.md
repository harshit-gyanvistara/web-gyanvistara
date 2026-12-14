# web-gyanvistara

## Waitlist form

`app/api/waitlist` forwards entries to `POST /expected/customer` on the core service, with `eventName` set to "Website waitlist".
Set `CORESERVICE_URL` to point at another environment.
