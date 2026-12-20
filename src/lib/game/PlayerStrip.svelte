<script>
  import { linkTarget } from './profileLink.js';

  let {
    color,
    name,
    href = null,
    rank = null,
    captures = 0,
    position = 'top',
    active = false,
    online = null
  } = $props();

  function rankSuffix(rank) {
    if (!rank) return '';
    return ` (${rank})`;
  }
</script>

<div class="ruser ruser-{position} color-icon is {color}" class:active>
  {#if online === true}
    <i data-testid="presence-{color}" class="presence online"></i>
  {:else if online === false}
    <i data-testid="presence-{color}" class="presence offline"></i>
  {/if}
  <name><a {href} target={linkTarget(href)}>{name}{rankSuffix(rank)}</a></name>
  {#if captures > 0}
    <span class="material">+{captures}</span>
  {/if}
</div>
