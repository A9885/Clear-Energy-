# Clear Energy — 3-App Take-Home · Support Materials

This ZIP contains the reference materials for the take-home task.
The **full brief** has been sent to you separately as `Technical_Round_3Apps_TakeHome.docx` (or in the Upwork message body).

## What's inside

| File | Purpose |
| --- | --- |
| `mockups/customer_orders.html` | Visual reference — "Today's Orders" screen for the Customer App |
| `mockups/driver_trip.html` | Visual reference — "Today's Trip" screen for the Driver App |
| `mockups/admin_pending.html` | Visual reference — "Pending Actions" screen for Admin Mobile |
| `openapi.yaml` | 3-endpoint spec slice that all three apps consume |
| `mock-api.json` | Runnable mock backend data — `npx json-server mock-api.json --port 4000` |
| `assets/clear_energy_logo.png` | Logo for use in your apps |

## Quick start

1. Open each HTML in your browser (Chrome / Safari / Firefox) to see the design intent.
2. Read `openapi.yaml` to understand the API shape.
3. Start the mock backend: `npx json-server mock-api.json --port 4000`
4. Test it: `curl http://localhost:4000/orders?customerId=c-001`
5. Build the 3 apps + shared package per the main brief.

## Notes

- The mockup HTMLs are visual reference, **not** code to copy. They use Tailwind + Lucide icons.
- The mock backend is configured to return paginated, filterable lists out of the box (json-server's defaults).
- All money values in the API are integer paise (₹1,180 = 118000). Format on the client.
- All timestamps are ISO 8601 UTC.
- Status enums are documented in `openapi.yaml` schemas.

## Submission

- GitHub repo link → email to **hello@telanganagas.com**
- Subject: `Clear Energy 3-app take-home — [Your Name]`
- 48-hour window from receipt of the brief
- ₹2,500 honorarium paid on submission via Upwork

Good luck.

—
Lingam Rajender Reddy
Founder, Clear Thermal Energy (OPC) Pvt Ltd
Trading as Clear Energy · Hyderabad, India
