import { requireStaff } from "@/lib/requireStaff";
import FittingTest from "@/components/FittingTest";

export const dynamic = "force-dynamic";

/**
 * CALIBRATION PAGE for the online fitting (founder 2026-12-06: "the online
 * fitting is only available after payment, how can I test it"). The founder
 * runs the real tool on 5-10 women, types each woman's TAPE measurement next
 * to the estimate, and copies the comparison out so CALIBRATION in
 * lib/bodyMeasure.ts can be set from data instead of feel.
 *
 * ⚠️ STAFF CHECK IN THE DATA PATH (lib/requireStaff.ts), notFound() for anyone
 * else. Nothing is saved: no API call, no storage. The photos never leave the
 * phone, exactly as in the customer tool.
 */
export default async function FittingTestPage() {
  await requireStaff();
  return <FittingTest />;
}
