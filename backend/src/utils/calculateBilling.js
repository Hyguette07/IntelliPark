function calculateBilling(entryTime, exitTime, ratePerHour) {
  const durationMs = new Date(exitTime) - new Date(entryTime);
  const totalMinutes = Math.max(Math.ceil(durationMs / 60000), 1);
  const billedHours = Math.ceil(totalMinutes / 60);
  const totalCharged = billedHours * ratePerHour;

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return {
    totalMinutes,
    billedHours,
    totalCharged,
    durationText: `${hours}h ${minutes}m`
  };
}

module.exports = calculateBilling;
