/**
 * Entity: Production
 * Represents monthly feed production volumes (in tonnes).
 * Maps to the `production` table.
 */
class Production {
  /**
   * @param {object} data
   * @param {string} data.id
   * @param {string} data.report_id
   * @param {'jan'|'feb'|'mar'} data.month
   * @param {'pigs'|'poultry'} data.feed_type
   * @param {number} data.volume_tonnes
   */
  constructor({ id, report_id, month, feed_type, volume_tonnes }) {
    this.id           = id;
    this.reportId     = report_id;
    this.month        = month;
    this.feedType     = feed_type;
    this.volumeTonnes = parseFloat(volume_tonnes) ?? 0;
  }

  static fromRow(row) {
    if (!row) return null;
    return new Production(row);
  }

  static fromRows(rows = []) {
    return rows.map(Production.fromRow);
  }

  toJSON() {
    return {
      id:           this.id,
      reportId:     this.reportId,
      month:        this.month,
      feedType:     this.feedType,
      volumeTonnes: this.volumeTonnes,
    };
  }
}

module.exports = Production;
