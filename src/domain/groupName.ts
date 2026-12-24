/** A meaning group as he reads it. The data keeps keys such as "example-listing"; those stay the keys everywhere else. */
export function groupName(key: string): string {
  const s = key.replace(/(?<=[a-z])-(?=[a-z])/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}
