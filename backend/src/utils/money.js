// 0.1 + 0.2 problems show up fast once tax gets involved
function round2(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

module.exports = { round2 };
