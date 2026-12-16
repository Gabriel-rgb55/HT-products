// Email programs turn anything that looks like an address into a clickable
// link. This rewrites "www.example.com" to "www[.]example[.]com" so that
// links typed by a stranger cannot be clicked by mistake.
const LINK_PATTERN =
  /(?:https?|ftp):\/\/\S+|(?:[\p{L}\p{N}-]+\.)+(?!ex(?!\p{L}))\p{L}{2,}(?:\/\S*)?|(?:\d{1,3}\.){3}\d{1,3}(?:\/\S*)?/giu;

export function defangLinks(value: string) {
  return value.replace(LINK_PATTERN, (link) =>
    link.replace(/:\/\//g, "[://]").replace(/\./g, "[.]")
  );
}
