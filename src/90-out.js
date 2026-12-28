/** Light, dark, or as the device says. */
const theme = {
  get now() { return document.documentElement.dataset.theme ?? 'light'; },
  choose(value) {
    const dark = value === 'dark' || (value === 'device' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    for (const el of document.querySelectorAll('.daylight')) el.setAttribute('aria-checked', String(dark));
  },
};

window.IndexingDog = {
  glass, glide, theme, h, svg, num, percent, popover, hue,
  Button, ThemeSwitch, Toolbar, TopBar, Tabs, Menu, Picker, Dialog, Confirm, Toast, Tooltip, Switch, Slider, Composer, SelectionBar, SideNav,
  Well, Input, Field, Select, Checkbox, Chip, Badge, Notice, Mark, Logo, Greeting, Card, Tile, Table, Details, Code, Empty, Skeleton, Loading,
  Chart, Legend, Hero, Ranks, Shares, Funnel, Retention, Calendar, Interval, Meter,
};
if (!('glassOff' in document.documentElement.dataset)) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', glass.start); else glass.start();
  glide.start();
}
