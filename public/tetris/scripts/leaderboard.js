export async function submitGameScore(results, game) {
  game.nameInput.disabled = true;
  game.submitButton.textContent = 'Submitting...';

  try {
    const success = await window.submitScore(results);

    if (success) {
      game.submitButton.textContent = 'Submitted';
      game.submitButton.classList.add('disabled');

      try {
        await window.displayLeaderboard();
      } catch (error) {
        console.error('Leaderboard refresh failed:', error);
      }
    } else {
      game.submitButton.textContent = 'Failed - Retry';
    }

    return Boolean(success);
  } catch (error) {
    console.error('Leaderboard submission failed:', error);

    game.submitButton.textContent = 'Failed - Retry';

    return false;
  } finally {
    if (!game.scoreSubmitted && !game.scoreSubmitting) {
      game.nameInput.disabled = false;
    }
  }
}

export async function prepareScore(game) {
  const playerName = game.nameInput?.value.trim() ?? '';

  if (!playerName || playerName.length < 2 || playerName.length > 15) {
    if (game.nameInput) {
      game.nameInput.focus();

      if (!playerName) {
        game.nameInput.setCustomValidity('Please enter your name.');
      } else if (playerName.length < 2) {
        game.nameInput.setCustomValidity('Name must be at least 2 characters.');
      } else {
        game.nameInput.setCustomValidity('Name must be no more than 15 characters.');
      }

      game.nameInput.reportValidity();
      game.nameInput.addEventListener('input', () => game.nameInput.setCustomValidity(''), { once: true });
    }

    return false;
  }

  const gameDuration = game.gameStartTime ? Math.floor((Date.now() - game.gameStartTime) / 1000) : 0;

  const results = {
    player_name: playerName,
    score: game.score,
    level: game.level,
    top_speed: game.speed,
    rows_cleared: game.rowsCleared,
    duration: game.gameDuration ?? gameDuration,
  };

  return submitGameScore(results, game);
}
