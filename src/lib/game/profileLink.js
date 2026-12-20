function isGuest(name) {
  return name === 'Guest' || /^Guest\d{4}$/.test(name);
}

function isAILabel(name) {
  return name.startsWith('AI (strength ');
}

function hasLocalProfile(name, game) {
  if (!name || isGuest(name) || isAILabel(name)) return false;
  if (game.gameType === 'ogs') return false;
  if (game.gameType !== 'uploaded') return true;
  const owners = game.owners ?? [];
  return owners.includes(name);
}

export function ogsProfileHref(player) {
  if (!player?.id) return null;
  return `https://online-go.com/player/${player.id}`;
}

export function profileHref(name, game, ogsPlayer) {
  if (hasLocalProfile(name, game)) return `/profile/${name}`;
  if (!game.ogsGameId) return null;
  return ogsProfileHref(ogsPlayer);
}

export function linkTarget(href) {
  const isExternal = href?.startsWith('https://') ?? false;
  return isExternal ? '_blank' : null;
}
