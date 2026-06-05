/**
 * Entity: Employee
 * Represents monthly employee headcount figures for a report.
 * Maps to the `employees` table.
 */
class Employee {
  /**
   * @param {object} data
   * @param {string} data.id
   * @param {string} data.report_id
   * @param {'jan'|'feb'|'mar'} data.month
   * @param {number} data.male
   * @param {number} data.female
   * @param {number} data.permanent
   * @param {number} data.casual
   * @param {number} data.youth
   * @param {number} data.pwd
   */
  constructor({ id, report_id, month, male, female, permanent, casual, youth, pwd }) {
    this.id        = id;
    this.reportId  = report_id;
    this.month     = month;
    this.male      = male      ?? 0;
    this.female    = female    ?? 0;
    this.permanent = permanent ?? 0;
    this.casual    = casual    ?? 0;
    this.youth     = youth     ?? 0;
    this.pwd       = pwd       ?? 0;
  }

  /** Total headcount for this month. */
  get total() {
    return this.male + this.female;
  }

  static fromRow(row) {
    if (!row) return null;
    return new Employee(row);
  }

  static fromRows(rows = []) {
    return rows.map(Employee.fromRow);
  }

  toJSON() {
    return {
      id:        this.id,
      reportId:  this.reportId,
      month:     this.month,
      male:      this.male,
      female:    this.female,
      permanent: this.permanent,
      casual:    this.casual,
      youth:     this.youth,
      pwd:       this.pwd,
      total:     this.total,
    };
  }
}

module.exports = Employee;
