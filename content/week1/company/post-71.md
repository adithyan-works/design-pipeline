---
postId: post-71
date: 2026-02-27
title: Admin console is the API
hook: insider-secret
keyStats:
  - "Adobe Creative Cloud: user removal via admin console in 45 seconds — no deprovisioning API"
  - "ChatGPT Enterprise: usage data in admin console — no usage API"
  - "Figma: access verification via admin console — no deprovisioning API"
  - "Kandji: device lock via admin console — no device lock API"
lane: company
style: stitchflow-social
---
The admin console IS the API.

Every SaaS app has a web interface where administrators manage users: add them, remove them, check activity, change roles. If a human can do it in a browser, it can be automated.

Offboarding from Adobe Creative Cloud: navigate to Admin Console, search the user, remove from organization. An admin does this in 45 seconds. Browser automation does it in the same steps, with the same result, with a logged evidence trail.

License usage from ChatGPT Enterprise: navigate to Admin, Usage, export. There's no API for this data. But it's right there in the admin console.

Access verification for Figma: navigate to Admin, Members, check access level. No API needed.

Three workflow examples, all for apps without APIs. Stitchflow treats browser automation as co-equal with API. Not a workaround. An architecture decision.
