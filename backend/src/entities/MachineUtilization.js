/**
 * Entity: MachineUtilization
 * Represents monthly machine capacity and utilization for a report.
 * Maps to the `machine_utilization` table.
 */
class MachineUtilization {
  /**
   * @param {object} data
   * @param {string} data.id
   * @param {string} data.report_id
   * @param {'jan'|'feb'|'mar'} data.month
   * @param {number} data.capacity_tonnes
   * @param {number} data.utilization_pct   — 0 to 100
   */
  constructor({ id, report_id, month, capacity_tonnes, utilization_pct }) {
    this.id              = id;
    this.reportId        = report_id;
    this.month           = month;
    this.capacityTonnes  = parseFloat(capacity_tonnes)  ?? 0;
    this.utilizationPct  = parseFloat(utilization_pct)  ?? 0;
  }

  /** Actual volume used based on capacity and utilization percentage. */
  get actualVolume() {
    return parseFloat(((this.capacityTonnes * this.utilizationPct) / 100).toFixed(2));
  }

  static fromRow(row) {
    if (!row) return null;
    return new MachineUtilization(row);
  }

  static fromRows(rows = []) {
    return rows.map(MachineUtilization.fromRow);
  }

  toJSON() {
    return {
      id:             this.id,
      reportId:       this.reportId,
      month:          this.month,
      capacityTonnes: this.capacityTonnes,
      utilizationPct: this.utilizationPct,
      actualVolume:   this.actualVolume,
    };
  }
}

module.exports = MachineUtilization;
