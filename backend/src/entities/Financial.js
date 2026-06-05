/**
 * Entity: Financial
 * Represents a monthly financial figure (sales, exports, profit, investment).
 * Maps to the `financials` table.
 */
class Financial {
  /**
   * @param {object} data
   * @param {string} data.id
   * @param {string} data.report_id
   * @param {'jan'|'feb'|'mar'} data.month
   * @param {'pigs'|'poultry'|null} data.feed_type   — null for profit/investment
   * @param {'sales'|'exports'|'profit'|'investment'} data.category
   * @param {number} data.amount_rwf
   */
  constructor({ id, report_id, month, feed_type, category, amount_rwf }) {
    this.id        = id;
    this.reportId  = report_id;
    this.month     = month;
    this.feedType  = feed_type ?? null;
    this.category  = category;
    this.amountRwf = parseInt(amount_rwf, 10) ?? 0;
  }

  static fromRow(row) {
    if (!row) return null;
    return new Financial(row);
  }

  static fromRows(rows = []) {
    return rows.map(Financial.fromRow);
  }

  toJSON() {
    return {
      id:        this.id,
      reportId:  this.reportId,
      month:     this.month,
      feedType:  this.feedType,
      category:  this.category,
      amountRwf: this.amountRwf,
    };
  }
}

module.exports = Financial;
