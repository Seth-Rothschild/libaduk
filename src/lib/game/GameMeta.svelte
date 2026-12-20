<script>
  import { linkTarget } from './profileLink.js';

  let {
    boardSize,
    status,
    winner,
    winnerResult,
    mySign,
    isSpectator,
    blackName,
    whiteName,
    gameType = null,
    gameUrl = null,
    ogsGameId = null,
    ranked = false,
    komi = null,
    rules = null,
    timeControl = null,
    handicap = 0,
    blackRank = null,
    whiteRank = null,
    blackHref = null,
    whiteHref = null
  } = $props();

  function rankSuffix(rank) {
    if (!rank) return '';
    return ` (${rank})`;
  }

  function formatResult(result) {
    if (!result) return null;
    if (result.endsWith('+R')) return 'by resignation';
    if (result.endsWith('+T')) return 'on time';
    return result;
  }

  async function copyLink() {
    await navigator.clipboard.writeText(gameUrl);
  }

  const showWaiting = $derived(status === 'waiting' && !isSpectator);
  const isLobbyGame = $derived(gameType === 'hook');
  const setupParts = $derived(
    [
      ranked ? 'Ranked' : 'Casual',
      `${boardSize}×${boardSize}`,
      rules,
      timeControl,
      handicap ? `Handicap ${handicap}` : null,
      komi != null ? `Komi ${komi}` : null,
      'Go'
    ]
      .filter(Boolean)
      .join(' • ')
  );
</script>

<div class="game__meta">
  <section>
    <div class="game__meta__infos" data-icon="&#xe015;">
      {#if ogsGameId}
        <a class="setup" href="https://online-go.com/game/{ogsGameId}" target="_blank"
          >{setupParts}</a
        >
      {:else}
        <div class="setup">{setupParts}</div>
      {/if}
    </div>
    <div class="game__meta__players">
      <div class="player color-icon is black text">
        <a href={blackHref} target={linkTarget(blackHref)}>{blackName}{rankSuffix(blackRank)}</a>
      </div>
      <div class="player color-icon is white text">
        <a href={whiteHref} target={linkTarget(whiteHref)}>{whiteName}{rankSuffix(whiteRank)}</a>
      </div>
    </div>
  </section>
  {#if showWaiting}
    <section class="waiting-section">
      <div class="waiting-header">
        <span class="waiting-pulse"></span>
        Waiting for opponent
      </div>
      <p class="waiting-context">
        {#if isLobbyGame}
          Visible in the lobby — anyone can join, or you can share this link with a specific person.
        {:else}
          Not visible from the lobby. You'll need to share this link to invite your opponent.
        {/if}
      </p>
      {#if gameUrl}
        <button class="copy-link-btn" onclick={copyLink}>Copy link</button>
      {/if}
    </section>
  {/if}
  {#if status === 'gameover'}
    <section class="status">
      {#if isSpectator}
        {winner === 1 ? 'Black' : 'White'} wins{formatResult(winnerResult)
          ? ` ${formatResult(winnerResult)}`
          : ''}.
      {:else if winnerResult}
        {winner === mySign ? 'You win!' : 'You lose.'} &mdash; {formatResult(winnerResult)}
      {:else}
        {winner === mySign ? 'You win!' : 'You lose.'}
      {/if}
    </section>
  {/if}
  {#if status === 'abandoned'}
    <section class="status">{isSpectator ? 'A player left.' : 'Opponent left.'}</section>
  {/if}
  {#if status === 'cancelled'}
    <section class="status">Game cancelled.</section>
  {/if}
</div>
