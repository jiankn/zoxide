const headings: Record<string, string> = {
  '/tutorials/fzf-integration': 'zsh: open the picker with Space and Tab',
  '/blog/zoxide-commands': 'add and remove: operate on paths',
  '/blog/zoxide-alias-autocomplete': 'Next steps',
};

export function adsterraHeading(locale: string, path: string) {
  return locale === 'en' ? headings[path] : undefined;
}
