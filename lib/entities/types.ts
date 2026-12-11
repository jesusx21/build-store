export interface EntitySchema<Id, DateTime = Date> {
  id?: Id;
  createdAt?: DateTime;
  updatedAt?: DateTime;
}
