class Report {
  constructor({ id, quarter, period_start, period_end, status, submitted_by, submitted_by_name, created_at, updated_at }) {
    this.id              = id;
    this.quarter         = quarter;
    this.periodStart     = period_start;
    this.periodEnd       = period_end;
    this.status          = status || 'pending';
    this.submittedBy     = submitted_by;
    this.submittedByName = submitted_by_name;
    this.createdAt       = created_at;
    this.updatedAt       = updated_at;
  }

  static fromRow(row) {
    if (!row) return null;
    return new Report(row);
  }

  toJSON() {
    return {
      id:              this.id,
      quarter:         this.quarter,
      periodStart:     this.periodStart,
      periodEnd:       this.periodEnd,
      status:          this.status,
      submittedBy:     this.submittedBy,
      submittedByName: this.submittedByName,
      createdAt:       this.createdAt,
      updatedAt:       this.updatedAt,
    };
  }
}

module.exports = Report;
