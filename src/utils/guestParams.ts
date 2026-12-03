/**
 * Utility to extract personalized guest name from URL query parameter ?guest=Name
 */
export function getGuestName(): string {
  if (typeof window === 'undefined') return "Our Dear Friend";
  
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("guest") || params.get("name") || params.get("to");
  
  if (!guest || !guest.trim()) {
    return "Our Dear Friend";
  }
  
  // Clean up and decode string nicely
  return decodeURIComponent(guest.trim());
}
