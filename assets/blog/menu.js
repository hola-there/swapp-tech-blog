// Closes the phone menu when a link in it is used. Opening and closing with the button needs no script.
addEventListener('click', e => {
  const list = e.target.closest?.('#menu-links');
  if (list?.hidePopover && e.target.closest('a') && list.matches(':popover-open')) list.hidePopover();
});
