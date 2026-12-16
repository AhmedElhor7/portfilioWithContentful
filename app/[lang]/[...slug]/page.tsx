import { notFound } from "next/navigation";

/**
 * @description Sends every unknown path inside a locale to the localized 404
 * page instead of the framework's unstyled one.
 */
export default function CatchAll() {
  notFound();
}
