var lifePoints = 4000;

document.getElementById('attack-btn').addEventListener('click', function() {
  var damage = parseInt(document.getElementById('damage-input').value);

  if (!isNaN(damage) && damage > 0 && lifePoints > 0) {
    lifePoints -= damage;

    if (lifePoints < 0) {
      lifePoints = 0;
    }

    document.getElementById('lp-bar').value = lifePoints;
    document.getElementById('lp-display').innerHTML = '<strong>' + lifePoints.toLocaleString() + '</strong>';
  }
});
