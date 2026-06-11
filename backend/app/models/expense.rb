class Expense < ApplicationRecord
  belongs_to :category

  validate :date_not_in_future

  private

  def date_not_in_future
    return unless date.present? && date > Date.today

    errors.add(:date, "cannot be in the future")
  end
end
