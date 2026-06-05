/**
 * Entity: Challenge
 * Represents a reported challenge and its paired special request.
 * Maps to the `challenges` table.
 */
class Challenge {
  /**
   * @param {object} data
   * @param {string} data.id
   * @param {string} data.report_id
   * @param {string} data.challenge
   * @param {string} data.special_request
   * @param {number} data.sort_order
   */
  constructor({ id, report_id, challenge, special_request, sort_order }) {
    this.id             = id;
    this.reportId       = report_id;
    this.challenge      = challenge      ?? '';
    this.specialRequest = special_request ?? '';
    this.sortOrder      = sort_order     ?? 0;
  }

  static fromRow(row) {
    if (!row) return null;
    return new Challenge(row);
  }

  static fromRows(rows = []) {
    return rows.map(Challenge.fromRow);
  }

  toJSON() {
    return {
      id:             this.id,
      reportId:       this.reportId,
      challenge:      this.challenge,
      specialRequest: this.specialRequest,
      sortOrder:      this.sortOrder,
    };
  }
}

module.exports = Challenge;
